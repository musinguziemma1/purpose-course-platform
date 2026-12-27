import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { randomUUID } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import dotenv from "dotenv";
import pg from "pg";

const key = randomUUID(), people = {};
let client, staff, appPool;

before(async () => {
  const env = dotenv.parse(readFileSync(".env")), uri = new URL(env.DATABASE_URL);
  assert.ok(uri.hostname === "127.0.0.1" && uri.port === "54329", "Staff fixtures require project-local PostgreSQL.");
  process.env.DATABASE_URL = env.DATABASE_URL;
  staff = await import("../src/db/staff.ts");
  appPool = (await import("../src/db/index.ts")).pool;
  client = new pg.Client({ connectionString: env.DATABASE_URL });
  await client.connect();
  for (const [name, slug, active, demo] of [["owner", "super_admin", true, false], ["platform", "platform_admin", true, false], ["moderator", "moderator", true, false], ["mentor", "mentor", true, false], ["learner", "student", true, false], ["inactive", "super_admin", false, false], ["demo", "super_admin", true, true]]) {
    const userId = (await client.query("insert into users(email,password_hash,is_active,is_demo_account) values($1,'unused',$2,$3) returning id", [`${key}-${name}@example.invalid`, active, demo])).rows[0].id;
    people[name] = (await client.query("insert into profiles(user_id,role_id,full_name,slug) select $1,id,$2,$2 from roles where slug=$3 returning id", [userId, `${key}-${name}`, slug])).rows[0].id;
  }
});

after(async () => {
  await client?.query("delete from profiles where id = any($1::uuid[])", [Object.values(people)]);
  await client?.query("delete from users where email like $1", [`${key}%`]);
  await client?.end();
  await appPool?.end();
});

test("alerts reach active staff by permission and skip learners, inactive and demo accounts", async () => {
  const names = async (permission) => {
    const ids = await staff.staffWithPermission(permission);
    return Object.keys(people).filter((name) => ids.includes(people[name])).sort();
  };
  assert.deepEqual(await names("community.moderate"), ["moderator", "owner", "platform"]);
  assert.deepEqual(await names("audience.view"), ["owner", "platform"]);
});

test("no code compares a role with the retired admin slug", () => {
  const files = readdirSync("src", { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile() && /\.tsx?$/.test(entry.name)).map((entry) => join(entry.parentPath, entry.name));
  assert.ok(files.length > 100);
  const offenders = files.filter((file) => /(roleSlug\s*===?\s*|roles\.slug,\s*\[?[^)\]]*)["']admin["']/.test(readFileSync(file, "utf8")));
  assert.deepEqual(offenders, []);
});
