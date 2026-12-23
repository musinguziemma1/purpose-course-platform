import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

// Hobby teams get 5,000 Vercel schedule firings per billing period, counted across
// every project, environment and Preview branch. Recurring jobs are therefore
// triggered from GitHub Actions and vercel.json declares no schedules.

test("vercel.json declares no Vercel schedules or crons", async () => {
  const config = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
  assert.equal(config.schedules, undefined);
  assert.equal(config.crons, undefined);
});

test("one authenticated GitHub workflow runs every production worker", async () => {
  const workflow = await readFile(new URL("../.github/workflows/scheduled-jobs.yml", import.meta.url), "utf8");
  assert.match(workflow, /^\s+- cron: "[^"]+"$/m);
  assert.match(workflow, /\/api\/jobs\/run/);
  assert.match(workflow, /secrets\.CRON_SECRET/);
  assert.match(workflow, /Authorization: Bearer \$CRON_SECRET/);
  assert.doesNotMatch(workflow, /jobs\/run\?/, "the secret must not travel in a query string");

  const route = await readFile(new URL("../src/app/api/jobs/run/route.ts", import.meta.url), "utf8");
  for (const job of ["publishScheduledArticles", "expireLiveSessions", "purgeLoginAttempts", "deliverQueuedEmails", "authorizeJob"]) {
    assert.match(route, new RegExp(`\\b${job}\\b`), `${job} must run on the shared schedule`);
  }
  assert.match(route, /export const POST = GET/);
});
