import assert from "node:assert/strict";
import { test } from "node:test";
import { assertProjectLocalDatabase, databaseConfig } from "./database-config.mjs";

test("remote connections reject missing certificates and enforce verified TLS despite URI SSL overrides", () => {
  const DATABASE_URL = "postgresql://backend:example@host.pooler.supabase.com:5432/postgres?ssl=false&sslmode=disable&sslrootcert=untrusted.pem";
  assert.throws(() => databaseConfig({ DATABASE_URL }), /DATABASE_SSL_CA/);
  const config = databaseConfig({ DATABASE_URL, DATABASE_SSL_CA: "certificate\\ncontents" });
  assert.deepEqual(config.ssl, { ca: "certificate\ncontents", rejectUnauthorized: true });
  assert.equal(new URL(config.connectionString).searchParams.has("sslmode"), false);
  assert.equal(new URL(config.connectionString).searchParams.has("sslrootcert"), false);
  assert.equal(new URL(config.connectionString).searchParams.has("ssl"), false);
});

test("project-local connections work without a cloud certificate", () => {
  const config = databaseConfig({ DATABASE_URL: "postgresql://local:example@127.0.0.1:54329/local" });
  assert.equal(config.ssl, undefined);
});

test("schema pushes are confined to the project-local database", () => {
  assert.doesNotThrow(() => assertProjectLocalDatabase({ DATABASE_URL: "postgresql://local:example@127.0.0.1:54329/local" }));
  for (const DATABASE_URL of [
    "postgresql://backend:example@host.pooler.supabase.com:5432/postgres",
    "postgresql://backend:example@host.pooler.supabase.com:54329/postgres",
    "postgresql://local:example@127.0.0.1:5432/local",
  ]) {
    assert.throws(() => assertProjectLocalDatabase({ DATABASE_URL }), /project-local database/);
  }
  assert.throws(() => assertProjectLocalDatabase({}), /DATABASE_URL is required/);
});

test("connection pools reject invalid or excessive sizes", () => {
  for (const max of ["0", "21", "NaN", "2.5"]) {
    assert.throws(() => databaseConfig({ DATABASE_URL: "postgresql://localhost/local", DATABASE_POOL_MAX: max }), /DATABASE_POOL_MAX/);
  }
});
