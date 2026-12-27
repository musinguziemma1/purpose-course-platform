import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { randomBytes, randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import dotenv from "dotenv";
import pg from "pg";

const key = randomUUID(), staff = {}, rates = [];
let client, waitlist, cohortNames, appPool, originalCohort;
const rateKey = () => { const value = randomBytes(32).toString("hex"); rates.push(value); return value; };
const input = (name, overrides = {}) => ({ fullName: "Waitlist fixture", email: `${key}-${name}@example.invalid`, levelSlug: "", notes: "", ...overrides });
const requests = async (name) => (await client.query("select * from enrollments where email=$1", [`${key}-${name}@example.invalid`])).rows;
const notified = async (name) => (await client.query("select recipient_id from notifications where body like $1", [`%${key}-${name}@example.invalid%`])).rows.map((row) => row.recipient_id);
const setCohort = (value) => value === undefined
  ? client.query("delete from site_settings where key='cohort_name'")
  : client.query("insert into site_settings(key,value) values('cohort_name',$1) on conflict(key) do update set value=excluded.value", [value]);

before(async () => {
  const env = dotenv.parse(readFileSync(".env")), uri = new URL(env.DATABASE_URL);
  assert.ok(uri.hostname === "127.0.0.1" && uri.port === "54329", "Waitlist fixtures require project-local PostgreSQL.");
  process.env.DATABASE_URL = env.DATABASE_URL;
  waitlist = await import("../src/db/waitlist.ts");
  cohortNames = await import("../src/lib/cohort-name.ts");
  appPool = (await import("../src/db/index.ts")).pool;
  client = new pg.Client({ connectionString: env.DATABASE_URL });
  await client.connect();
  originalCohort = (await client.query("select value from site_settings where key='cohort_name'")).rows[0]?.value;
  for (const [name, slug, active, demo] of [["owner", "super_admin", true, false], ["platform", "platform_admin", true, false], ["editor", "editor", true, false], ["mentor", "mentor", true, false], ["learner", "student", true, false], ["inactive", "super_admin", false, false], ["demo", "super_admin", true, true]]) {
    const userId = (await client.query("insert into users(email,password_hash,is_active,is_demo_account) values($1,'unused',$2,$3) returning id", [`${key}-staff-${name}@example.invalid`, active, demo])).rows[0].id;
    staff[name] = (await client.query("insert into profiles(user_id,role_id,full_name,slug) select $1,id,$2,$2 from roles where slug=$3 returning id", [userId, `${key}-${name}`, slug])).rows[0].id;
  }
});

after(async () => {
  if (!client) return;
  await setCohort(originalCohort);
  await client.query("delete from notifications where body like $1", [`%${key}%`]);
  await client.query("delete from activity_logs where entity_id = any($1)", [rates]);
  await client.query("delete from enrollments where email like $1", [`${key}%`]);
  await client.query("delete from subscribers where email like $1", [`${key}%`]);
  await client.query("delete from profiles where id = any($1::uuid[])", [Object.values(staff)]);
  await client.query("delete from users where email like $1", [`${key}%`]);
  await client.end();
  await appPool?.end();
});

test("requests alert active staff who can open the audience page, and nobody else", async () => {
  assert.ok((await waitlist.joinWaitlist(input("alert"), rateKey())).ok);
  const recipients = await notified("alert");
  for (const name of ["owner", "platform", "editor"]) assert.ok(recipients.includes(staff[name]), `${name} should be notified`);
  for (const name of ["mentor", "learner", "inactive", "demo"]) assert.ok(!recipients.includes(staff[name]), `${name} should not be notified`);
});

test("the cohort comes from site settings and may be unset", async () => {
  await setCohort("Cohort 09 · 2031");
  assert.match((await waitlist.joinWaitlist(input("named"), rateKey())).message, /Cohort 09 · 2031 interest list/);
  assert.equal((await requests("named"))[0].cohort, "Cohort 09 · 2031");
  await setCohort("  ");
  assert.match((await waitlist.joinWaitlist(input("unnamed"), rateKey())).message, /on the interest list/);
  assert.equal((await requests("unnamed"))[0].cohort, null);
  assert.equal(cohortNames.nextCohortName({}), null);
});

test("repeat requests keep one record and do not alert staff again", async () => {
  const rate = rateKey();
  const level = (await client.query("select slug from course_levels order by id limit 1")).rows[0].slug;
  for (const [name, levelSlug] of [["undecided", ""], ["levelled", level]]) {
    const first = await waitlist.joinWaitlist(input(name, { levelSlug }), rate);
    const alerts = (await notified(name)).length;
    assert.deepEqual(await waitlist.joinWaitlist(input(name, { levelSlug }), rate), first);
    assert.equal((await requests(name)).length, 1);
    assert.equal((await notified(name)).length, alerts);
  }
});

test("simultaneous requests from one connection cannot exceed the hourly limit", async () => {
  const rate = rateKey(), max = waitlist.MAX_WAITLIST_REQUESTS_PER_HOUR;
  const results = await Promise.all(Array.from({ length: max + 3 }, (_, index) => waitlist.joinWaitlist(input(`burst-${index}`), rate)));
  assert.equal(results.filter((result) => result.ok).length, max);
  assert.ok(results.filter((result) => !result.ok).every((result) => /Too many requests/.test(result.error)));
  assert.ok((await waitlist.joinWaitlist(input("other-connection"), rateKey())).ok);
  await client.query("update activity_logs set created_at = now() - interval '61 minutes' where entity_id=$1", [rate]);
  assert.ok((await waitlist.joinWaitlist(input("after-window"), rate)).ok);
});

test("invalid details are rejected without saving anything", async () => {
  for (const invalid of [{ fullName: " " }, { fullName: "x".repeat(161) }, { email: "not-an-email" }]) {
    assert.ok((await waitlist.joinWaitlist(input("invalid", invalid), rateKey())).error);
  }
  assert.ok((await waitlist.joinWaitlist(input("invalid"), "forged")).error);
  assert.equal((await requests("invalid")).length, 0);
});
