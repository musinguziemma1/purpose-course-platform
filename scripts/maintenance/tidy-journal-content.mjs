#!/usr/bin/env node
/**
 * Tidy public Journal tags: merge tags whose names differ only by case or spacing
 * (e.g. "prayer" and "prayer-practice" both named "Prayer & practice") into the
 * oldest tag.
 *
 *   node scripts/maintenance/tidy-journal-content.mjs [--dry-run] [--hosted]
 *
 * One transaction. Writes an undo record (merged tags) to
 * .local/backups/. Refuses a non-local database unless --hosted is given.
 */
import "../load-env.mjs";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import pg from "pg";
import { databaseConfig } from "../database-config.mjs";

const dryRun = process.argv.includes("--dry-run");
const connection = process.env.DATABASE_URL;
if (!connection) throw new Error("DATABASE_URL is missing.");
const host = new URL(connection).hostname;
const local = ["127.0.0.1", "localhost"].includes(host);
if (!local && !process.argv.includes("--hosted")) {
  console.error(`DATABASE_URL points at ${host}. Add --hosted to change that database.`);
  process.exit(1);
}

const client = new pg.Client(databaseConfig(process.env));
await client.connect();
const record = { host, at: new Date().toISOString(), mergedTags: [] };
try {
  await client.query("begin");

  const duplicateGroups = (
    await client.query(
      `select lower(trim(name)) as name, array_agg(id order by id) as ids, array_agg(slug order by id) as slugs
         from tags group by lower(trim(name)) having count(*) > 1`,
    )
  ).rows;
  for (const group of duplicateGroups) {
    const [keep, ...drop] = group.ids;
    for (const tagId of drop) {
      const moved = await client.query(
        "insert into article_tags (article_id, tag_id) select article_id, $1 from article_tags where tag_id = $2 on conflict do nothing",
        [keep, tagId],
      );
      await client.query("delete from article_tags where tag_id = $1", [tagId]);
      await client.query("delete from tags where id = $1", [tagId]);
      record.mergedTags.push({ name: group.name, kept: { id: keep, slug: group.slugs[0] }, removed: { id: tagId, slug: group.slugs[group.ids.indexOf(tagId)] }, articlesMoved: moved.rowCount });
    }
  }

  if (record.mergedTags.length) {
    await client.query(
      "insert into activity_logs (actor_id, action, entity_type, entity_id, description) values (null, 'content.tidied', 'article', null, $1)",
      [`Merged ${record.mergedTags.length} duplicate tags.`],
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

if (!dryRun && record.mergedTags.length) {
  const directory = resolve(".local/backups");
  mkdirSync(directory, { recursive: true });
  const file = resolve(directory, `tidy-journal-content-${record.at.replace(/[:.]/g, "-")}.json`);
  writeFileSync(file, `${JSON.stringify(record, null, 2)}\n`, "utf8");
  console.log(`Undo record: ${file}`);
}
console.log(`${dryRun ? "[dry run, nothing written] " : ""}${host}${local ? " (local)" : ""}`);
console.log(`Merged ${record.mergedTags.length} duplicate tags:`);
for (const tag of record.mergedTags) console.log(`  - "${tag.name}": kept ${tag.kept.slug}, removed ${tag.removed.slug} (${tag.articlesMoved} article links moved)`);
