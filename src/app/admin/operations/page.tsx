import Link from "next/link";
import { ArrowRight, ChevronDown, Database, Server } from "lucide-react";
import { requireAdminPage } from "@/lib/page-access";
import { getOperationsStatus } from "@/db/operations";
import { getTableCatalogue } from "@/db/table-catalogue";
import { Lcd, Led, Odometer } from "@/components/admin/console/instruments";
import { Caption, ConsoleHeader, Panel, Plate, keyClass, staggerStyle } from "@/components/admin/console/surfaces";

export const dynamic = "force-dynamic";
export const metadata = { title: "System health" };

export default async function SystemHealthPage() {
  await requireAdminPage("/admin/operations");
  const [status, catalogue] = await Promise.all([getOperationsStatus(), getTableCatalogue()]);
  const checks = [
    ["Enrolments needing identity or level review", status.counts.invalid_enrolments, "/admin/enrollments"],
    ["Enrolments with account email mismatch", status.counts.email_mismatches, "/admin/enrollments"],
    ["Expired sessions awaiting housekeeping", status.counts.stale_live_sessions, "/admin/academy/live"],
    ["Overdue scheduled publications", status.counts.overdue_publications, "/admin/articles"],
    ["Failed or uncertain email sends", status.counts.email_attention, "/admin/notifications"],
    ["Emails queued longer than 15 minutes", status.counts.old_queued_email, "/admin/notifications"],
  ] as const;
  const exceptions = checks.filter(([, count]) => Number(count) > 0).length;
  const servicesDown = [status.emailConfigured, status.nativeVideoReady].filter((ready) => !ready).length;
  const waiting = status.features.filter((item) => !item.ready);
  const databaseReady = !waiting.length && !catalogue.missing.length;
  // The headline covers the whole page, so it never reads "All clear" above an amber light further down.
  const attention = exceptions + servicesDown + (databaseReady ? 0 : 1);
  const checkedAt = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Kampala" }).format(new Date(status.checkedAt));

  return (
    <div className="space-y-6">
      <ConsoleHeader
        eyebrow="System"
        title="System health"
        description="What needs fixing today, and whether email, live video and the database are ready. Refresh the page to check again."
      />

      <section aria-labelledby="exceptions-heading" className="k-leather p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Plate>Needs attention</Plate>
            <h2 id="exceptions-heading" className="mt-3 flex items-center gap-2.5 font-serif text-[1.45rem] text-paper">
              <Led tone={attention ? "amber" : "green"} pulse={attention > 0} />
              {attention ? `${attention} ${attention === 1 ? "check needs" : "checks need"} attention` : "All clear"}
            </h2>
            {servicesDown || !databaseReady ? (
              <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-paper/75">
                {servicesDown ? <a href="#services" className="underline underline-offset-2 hover:text-gold-soft">{servicesDown === 1 ? "1 service" : `${servicesDown} services`} to set up</a> : null}
                {databaseReady ? null : <a href="#database" className="underline underline-offset-2 hover:text-gold-soft">Database update waiting</a>}
              </p>
            ) : null}
          </div>
          <p className="text-[12.5px] text-paper/65">
            Last checked <time dateTime={status.checkedAt}>{checkedAt}</time> (Kampala time)
          </p>
        </div>
        <dl className="k-stagger mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {checks.map(([label, count, href], index) => {
            const value = Number(count);
            return (
              <div key={label} style={staggerStyle(index)} className="k-leather-tile flex flex-col gap-4 p-4">
                <dt className="flex items-start gap-2.5 text-[13.5px] leading-snug text-paper/85">
                  <Led tone={value ? "amber" : "green"} pulse={value > 0} className="mt-1" />
                  <span>
                    {label}
                    <span className="sr-only">{value ? ": needs attention" : ": clear"}</span>
                  </span>
                </dt>
                <dd className="mt-auto flex items-end justify-between gap-3">
                  <Lcd alert={value > 0} className="text-[1.6rem]">
                    <Odometer value={value} />
                  </Lcd>
                  <Link href={href} className={keyClass("ghost", "sm")}>
                    Review <ArrowRight aria-hidden />
                  </Link>
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      <Panel id="services" title="Services" icon={Server} className="scroll-mt-24" bodyClassName="px-5 pb-4 pt-2 sm:px-7">
        <ul className="divide-y divide-navy/8">
          <li className="flex items-start gap-3 py-3">
            <Led tone={status.emailConfigured ? "green" : "amber"} className="mt-1.5" />
            <p className="min-w-0 text-[14px] text-stone-700">
              <span className="font-semibold text-navy">Account email:</span>{" "}
              {status.emailConfigured ? "configured — verify real delivery in Notifications" : "sender configuration incomplete"}.
            </p>
          </li>
          <li className="flex items-start gap-3 py-3">
            <Led tone={status.nativeVideoReady ? "green" : "amber"} className="mt-1.5" />
            <p className="min-w-0 text-[14px] text-stone-700">
              <span className="font-semibold text-navy">Live meetings:</span>{" "}
              {status.nativeVideoReady
                ? "in-platform room available"
                : "platform conference relay is not configured; add server-only TURN_URL with TURN_SECRET (preferred) or TURN_USERNAME and TURN_CREDENTIAL, then redeploy"}
              .
            </p>
          </li>
        </ul>
      </Panel>

      <Panel id="database" title="Database" icon={Database} className="scroll-mt-24" bodyClassName="space-y-5 px-5 pb-6 pt-4 sm:px-7">
        <div>
          <Caption>Updates by feature</Caption>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2" aria-label="Updates by feature">
            {status.features.map((item) => (
              <li key={item.feature} className="flex items-start gap-2.5 rounded-xl bg-cream/60 px-3 py-2.5 text-[13.5px] text-stone-700 shadow-[inset_0_1px_2px_rgba(10,26,48,0.1)]">
                <Led tone={item.ready ? "green" : "amber"} className="mt-1" />
                <span className="min-w-0 break-words">
                  <span className="font-semibold text-navy">{item.feature}:</span>{" "}
                  {item.ready ? "database ready" : `waiting for migration (missing ${item.missing.join(", ")}); run npm run db:migrate:supabase apply`}.
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Reference for whoever maintains the site; it opens by itself only when a table is missing. */}
        <details open={catalogue.missing.length > 0} className="k-drawer group overflow-hidden rounded-xl border border-navy/10">
          <summary className="flex min-h-12 cursor-pointer items-center gap-3 px-4 py-3 text-[14px] text-stone-700 hover:bg-cream/60">
            <Led tone={catalogue.missing.length ? "red" : "green"} pulse={catalogue.missing.length > 0} />
            <span className="min-w-0 flex-1">
              <span className="font-semibold text-navy">What the database stores</span>{" "}
              <span className="text-stone-600">
                {catalogue.total} tables{catalogue.missing.length ? `, ${catalogue.missing.length} missing` : ""}
              </span>
            </span>
            <ChevronDown aria-hidden className="h-4 w-4 shrink-0 text-stone-500 transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <div className="k-drawer-body grid gap-x-8 gap-y-6 border-t border-navy/10 px-4 py-5 lg:grid-cols-2">
            {catalogue.groups.map((group) => (
              <section key={group.name} aria-label={group.name}>
                <Caption>{group.name}</Caption>
                <ul className="mt-1.5 divide-y divide-navy/8">
                  {group.tables.map((entry) => (
                    <li key={entry.table} className="flex flex-wrap items-baseline gap-x-3 py-1.5">
                      <span className="k-mono break-all text-navy">{entry.table}</span>
                      <span className="text-[12.5px] text-stone-600">{entry.purpose}</span>
                      {entry.present ? null : <span className="ml-auto text-[11.5px] font-bold uppercase tracking-[0.08em] text-rose-700">missing</span>}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            {catalogue.others.length ? (
              <section aria-label="Other tables" className="lg:col-span-2">
                <Caption>Other tables</Caption>
                <p className="k-mono mt-2 break-words leading-relaxed text-navy">{catalogue.others.join(" · ")}</p>
              </section>
            ) : null}
          </div>
        </details>

        <p className="text-[12.5px] leading-relaxed text-stone-600">
          Backup and restore evidence is retained privately by the operator; this page does not certify backup retention or recovery readiness.
        </p>
      </Panel>
    </div>
  );
}
