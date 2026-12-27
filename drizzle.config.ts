import "./scripts/load-env.mjs";
import { defineConfig } from "drizzle-kit";
import { assertProjectLocalDatabase, databaseConfig } from "./scripts/database-config.mjs";

assertProjectLocalDatabase();
const connection = databaseConfig();

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dbCredentials: { url: connection.connectionString!, ssl: connection.ssl },
});
