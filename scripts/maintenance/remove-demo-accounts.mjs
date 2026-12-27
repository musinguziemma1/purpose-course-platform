#!/usr/bin/env node
/**
 * Remove the demo accounts and the content that exists only because of them.
 *
 *   node scripts/maintenance/remove-demo-accounts.mjs [--dry-run] [--hosted]
 *
 * Deletes, in one transaction:
 *   - the nine demo logins (the six former public seed logins and the three
 *     password-protected review accounts) with their profiles, sessions and
 *     every personal record that cascades from a profile (progress, attempts,
 *     certificates, notifications, coaching, goals, reflections, memberships);
 *   - the Journal articles they wrote, none of which are published;
 *   - the community threads they started, and seeded threads posted under the
 *     same sample names;
 *   - the live sessions they hosted;
 *   - their enrolments, the "Demo review cohort", and their analytics, email
 *     and security events.
 *
 * Keeps what other people rely on: uploaded media, the bookstore, published
 * articles and their review history, contact enquiries and the activity log.
 * Those rows only lose the link to the deleted account.
 *
 * Before changing anything it writes a checksummed snapshot of every table to
 * .local/backups/. Refuses a non-local database unless --hosted is given, and
 * refuses to delete an account that is still active. Running it again after a
 * successful run changes nothing.
 */
import "../load-env.mjs";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import pg from "pg";
import { databaseConfig } from "../database-config.mjs";

const DEMO_EMAILS = [
  "admin@purposecourse.org",
  "editor@purposecourse.org",
  "author@purposecourse.org",
  "writer@purposecourse.org",
  "mentor@purposecourse.org",
  "student@purposecourse.org",
  "demo.super-admin@purposecourse.invalid",
  "demo.mentor@purposecourse.invalid",
  "demo.student@purposecourse.invalid",
];
const DEMO_COHORT_SLUG = "demo-review-cohort";

const dryRun = process.argv.includes("--dry-run");
const connection = process.env.DATABASE_URL;
if (!connection) throw new Error("DATABASE_URL is missing.");
const host = new URL(connection).hostname;
const local = ["127.0.0.1", "localhost"].includes(host);
if (!local && !process.argv.includes("--hosted")) {
  console.error(`DATABASE_URL points at ${host}. Add --hosted to change that database.`);
  process.exit(1);
}

const identifier = (name) => `"${name.replaceAll('"', '""')}"`;
const digest = (text) => createHash("sha256").update(text).digest("hex");

const client = new pg.Client({ ...databaseConfig(process.env), statement_timeout: 90000, application_name: "purpose-remove-demo-accounts" });
await client.connect();
const at = new Date().toISOString();
const removed = {};
let accounts = [], backup = null;
try {
  await client.query("begin isolation level repeatable read");

  accounts = (
    await client.query(
      "select u.id as user_id, u.email, u.is_active, p.id as profile_id, p.full_name from users u left join profiles p on p.user_id = u.id where u.email = any($1::text[]) order by u.email",
      [DEMO_EMAILS],
    )
  ).rows;
  const active = accounts.filter((account) => account.is_active);
  if (active.length) throw new Error(`Still active, so not removed: ${active.map((account) => account.email).join(", ")}. Disable these accounts first.`);

  // An account flagged as demo that is not on the list needs a person to decide.
  const flagColumn = (await client.query("select 1 from pg_attribute where attrelid = 'public.users'::regclass and attname = 'is_demo_account' and not attisdropped")).rowCount > 0;
  if (flagColumn) {
    const unexpected = (await client.query("select email from users where is_demo_account and not (email = any($1::text[]))", [DEMO_EMAILS])).rows;
    if (unexpected.length) throw new Error(`Flagged as demo but not on the list: ${unexpected.map((row) => row.email).join(", ")}.`);
  }

  const userIds = accounts.map((account) => account.user_id);
  const profileIds = accounts.map((account) => account.profile_id).filter(Boolean);
  const realUsersBefore = (await client.query("select id from users where not (id = any($1::uuid[])) order by id", [userIds])).rows.map((row) => row.id);

  const cohort = (await client.query("select id from cohorts where slug = $1", [DEMO_COHORT_SLUG])).rows[0];
  if (cohort) {
    const realMembers = (await client.query("select count(*)::int as n from cohort_members where cohort_id = $1 and not (profile_id = any($2::uuid[]))", [cohort.id, profileIds])).rows[0].n;
    if (realMembers) throw new Error(`The ${DEMO_COHORT_SLUG} cohort has ${realMembers} members who are not demo accounts.`);
  }

  if (!dryRun && accounts.length) {
    const tables = (await client.query("select tablename from pg_tables where schemaname = 'public' order by tablename")).rows.map((row) => row.tablename);
    const data = {}, recordCounts = {};
    for (const table of tables) {
      data[table] = (await client.query(`select coalesce(json_agg(row_to_json(t)), '[]'::json) as rows from public.${identifier(table)} t`)).rows[0].rows;
      recordCounts[table] = data[table].length;
    }
    const contents = JSON.stringify({ format: "purpose-course-postgres-data-snapshot-v1", createdAt: at, source: "Before removing demo accounts", host, recordCounts, data });
    const directory = resolve(".local/backups");
    mkdirSync(directory, { recursive: true });
    const path = resolve(directory, `before-removing-demo-accounts-${at.replace(/[:.]/g, "-")}.json`);
    const checksum = digest(contents);
    writeFileSync(path, contents, { mode: 0o600 });
    writeFileSync(`${path}.sha256`, `${checksum}\n`, { mode: 0o600 });
    if (digest(readFileSync(path, "utf8")) !== checksum) throw new Error("Backup checksum verification failed.");
    backup = { path, checksum, tables: tables.length, records: Object.values(recordCounts).reduce((sum, count) => sum + count, 0) };
  }

  const run = async (label, sql, params) => {
    removed[label] = (await client.query(sql, params)).rowCount;
  };

  if (profileIds.length) {
    // Names the demo accounts posted under, so seeded threads that were never linked to an account go too.
    const sampleNames = (
      await client.query(
        "select full_name as name from profiles where id = any($1::uuid[]) union select author_name from discussion_threads where author_id = any($1::uuid[]) union select author_name from discussion_posts where author_id = any($1::uuid[])",
        [profileIds],
      )
    ).rows.map((row) => row.name).filter(Boolean);

    await run("articles", "delete from articles where author_id = any($1::uuid[])", [profileIds]);
    await run("community threads", "delete from discussion_threads where author_id = any($1::uuid[]) or (author_id is null and author_name = any($2::text[]))", [profileIds, sampleNames]);
    await run("community replies", "delete from discussion_posts where author_id = any($1::uuid[])", [profileIds]);
    await run("live sessions", "delete from live_sessions where host_id = any($1::uuid[])", [profileIds]);
    await run("analytics events", "delete from events where profile_id = any($1::uuid[])", [profileIds]);
    await run("learning events", "delete from learning_events where profile_id = any($1::uuid[])", [profileIds]);
    await run("email events", "delete from email_events where profile_id = any($1::uuid[])", [profileIds]);
    await run("security events", "delete from security_events where profile_id = any($1::uuid[])", [profileIds]);
  }
  await run("enrolments", "delete from enrollments where profile_id = any($1::uuid[]) or email = any($2::text[])", [profileIds, DEMO_EMAILS]);
  await run("cohorts", "delete from cohorts where slug = $1", [DEMO_COHORT_SLUG]);
  await run("demo audit entries", "delete from activity_logs where action = 'security.demo_accounts_verified'");
  await run("accounts", "delete from users where id = any($1::uuid[])", [userIds]);

  const left = (await client.query("select count(*)::int as n from users where email = any($1::text[])", [DEMO_EMAILS])).rows[0].n;
  const realUsersAfter = (await client.query("select id from users order by id")).rows.map((row) => row.id);
  if (left || realUsersAfter.join() !== realUsersBefore.join()) throw new Error("Verification failed: demo accounts remain or another account changed.");

  if (removed.accounts) {
    await client.query(
      "insert into activity_logs (actor_id, action, entity_type, entity_id, description) values (null, 'security.demo_accounts_removed', 'user', null, $1)",
      [`Removed ${removed.accounts} demo accounts and the records that belonged only to them.`],
    );
  }

  if (dryRun) await client.query("rollback");
  else await client.query("commit");
} catch (error) {
  await client.query("rollback").catch(() => undefined);
  throw error;
} finally {
  await client.end();
}

console.log(`${dryRun ? "[dry run, nothing written] " : ""}${host}${local ? " (local)" : ""}`);
console.log(`Demo accounts found: ${accounts.length}`);
for (const account of accounts) console.log(`  - ${account.email} (${account.full_name ?? "no profile"})`);
console.log("Removed:");
for (const [label, count] of Object.entries(removed)) console.log(`  ${label}: ${count}`);
if (backup) console.log(`Backup: ${backup.path} (${backup.records} rows in ${backup.tables} tables, sha256 ${backup.checksum.slice(0, 12)}…)`);
