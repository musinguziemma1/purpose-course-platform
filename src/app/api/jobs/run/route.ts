import { deliverQueuedEmails } from "@/db/email-delivery";
import { purgeLoginAttempts } from "@/db/login-throttle";
import { expireLiveSessions } from "@/db/operations";
import { publishScheduledArticles } from "@/db/publishing";
import { emailConfigurationError } from "@/lib/email";
import { authorizeJob } from "@/lib/job-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

// One scheduler call runs every recurring worker. It is triggered by the GitHub
// Actions workflow scheduled-jobs.yml rather than a Vercel Schedule, because Hobby
// teams get only 5,000 schedule firings per billing period across all projects.
async function attempt<T>(job: () => Promise<T>) {
  try { return { ok: true as const, result: await job() }; }
  catch (error) {
    console.error("Scheduled job failed", error);
    return { ok: false as const, error: "Job failed; see function logs." };
  }
}

export async function GET(request: Request) {
  if (!authorizeJob(request)) return new Response("Unauthorized", { status: 401 });
  const emailError = emailConfigurationError();
  // Run sequentially to keep the per-instance database pool small.
  const publishing = await attempt(publishScheduledArticles);
  const maintenance = await attempt(async () => ({ ...(await expireLiveSessions()), purgedLoginAttempts: await purgeLoginAttempts() }));
  const email = emailError ? { ok: true as const, skipped: emailError } : await attempt(() => deliverQueuedEmails());
  const failed = [publishing, maintenance, email].some((job) => !job.ok);
  return Response.json({ publishing, maintenance, email }, { status: failed ? 500 : 200, headers: { "Cache-Control": "no-store" } });
}

export const POST = GET;
