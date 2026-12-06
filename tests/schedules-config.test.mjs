import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

// Hobby teams get 5,000 schedule runs per billing period. One 15-minute schedule
// uses ~2,976 in a 31-day month; each extra 15-minute schedule adds that again.
const HOBBY_RUNS_PER_PERIOD = 5000;

function runsPerDay(expression) {
  const [minute, hour] = expression.split(" ");
  const perHour = minute.startsWith("*/") ? 60 / Number(minute.slice(2)) : minute === "*" ? 60 : 1;
  const hours = hour === "*" ? 24 : hour.startsWith("*/") ? 24 / Number(hour.slice(2)) : 1;
  return perHour * hours;
}

test("one authenticated schedule runs every production worker", async () => {
  const config = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
  assert.deepEqual(Object.values(config.schedules).map((schedule) => schedule.path), ["/api/jobs/run"]);
  for (const schedule of Object.values(config.schedules)) {
    assert.equal(schedule.schedule, "*/15 * * * *");
    assert.equal(schedule.requestMethod, "GET");
  }
  const route = await readFile(new URL("../src/app/api/jobs/run/route.ts", import.meta.url), "utf8");
  for (const job of ["publishScheduledArticles", "expireLiveSessions", "purgeLoginAttempts", "deliverQueuedEmails", "authorizeJob"]) {
    assert.match(route, new RegExp(`\\b${job}\\b`), `${job} must run on the shared schedule`);
  }
});

test("production schedules stay inside the Hobby run allowance", async () => {
  const config = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
  const monthly = Object.values(config.schedules).reduce((sum, schedule) => sum + runsPerDay(schedule.schedule) * 31, 0);
  assert.ok(monthly <= HOBBY_RUNS_PER_PERIOD * 0.7, `${monthly} runs per month leaves too little headroom under ${HOBBY_RUNS_PER_PERIOD}`);
});
