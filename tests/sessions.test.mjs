import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createHash, randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import dotenv from "dotenv";
import pg from "pg";

const key = randomUUID();
let client, sessions, db, authSessions, appPool, userId;
const stored = async () => (await client.query("select token from auth_sessions where user_id=$1", [userId])).rows.map((row) => row.token);
const find = (token) => db.select({ userId: authSessions.userId }).from(authSessions).where(sessions.activeSession(token));
const inOneHour = () => new Date(Date.now() + 3_600_000);

before(async () => {
  const env = dotenv.parse(readFileSync(".env")), uri = new URL(env.DATABASE_URL);
  assert.ok(uri.hostname === "127.0.0.1" && uri.port === "54329", "Session fixtures require project-local PostgreSQL.");
  process.env.DATABASE_URL = env.DATABASE_URL;
  sessions = await import("../src/db/sessions.ts");
  ({ db, pool: appPool } = await import("../src/db/index.ts"));
  ({ authSessions } = await import("../src/db/schema.ts"));
  client = new pg.Client({ connectionString: env.DATABASE_URL });
  await client.connect();
  userId = (await client.query("insert into users(email,password_hash) values($1,'unused') returning id", [`${key}@example.invalid`])).rows[0].id;
});

after(async () => {
  await client?.query("delete from users where id=$1", [userId]);
  await client?.end();
  await appPool?.end();
});

test("only a digest is stored, and the raw cookie token still opens the session", async () => {
  const token = await sessions.insertSession(userId, inOneHour());
  assert.match(token, /^[a-f0-9]{64}$/);
  assert.deepEqual(await stored(), [createHash("sha256").update(token).digest("hex")]);
  assert.deepEqual(await find(token), [{ userId }]);
  await sessions.deleteSession(token);
  assert.deepEqual(await stored(), []);
});

test("a value copied from the table cannot be replayed as a cookie", async () => {
  await sessions.insertSession(userId, inOneHour());
  const [leaked] = await stored();
  assert.deepEqual(await find(leaked), []);
  await sessions.deleteSession(leaked);
  assert.deepEqual(await stored(), [leaked]);
});

test("expired sessions are rejected", async () => {
  const token = await sessions.insertSession(userId, new Date(Date.now() - 1000));
  assert.deepEqual(await find(token), []);
});
