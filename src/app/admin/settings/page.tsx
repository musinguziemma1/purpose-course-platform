import { requireAdminPage } from "@/lib/page-access";
import Link from "next/link";
import { Lock, ShieldCheck, UserRound } from "lucide-react";
import { getSiteSettings } from "@/db/queries";
import { canManageSettings } from "@/lib/auth";
import { updateSettings } from "@/app/actions/site";
import { Field, Input } from "@/components/ui/field";
import { ConsoleHeader, Panel, keyClass } from "@/components/admin/console/surfaces";

export const dynamic = "force-dynamic";

export const metadata = { title: "Website settings" };

const SETTING_GROUPS: { title: string; fields: { key: string; label: string; hint?: string; long?: boolean }[] }[] = [
  {
    title: "Identity",
    fields: [
      { key: "site_name", label: "Site name" },
      { key: "tagline", label: "Tagline" },
      { key: "newsletter_name", label: "Newsletter name" },
    ],
  },
  {
    title: "Homepage",
    fields: [
      { key: "hero_headline", label: "Hero headline" },
      { key: "hero_subhead", label: "Hero subheading", long: true },
    ],
  },
  {
    title: "Programme",
    fields: [
      { key: "cohort_name", label: "Next cohort" },
      { key: "enrollment_status", label: "Enrolment status" },
      { key: "total_weeks", label: "Duration (weeks)", hint: "numeric" },
    ],
  },
  {
    title: "Contact",
    fields: [
      { key: "contact_email", label: "Primary email" },
      { key: "contact_email_secondary", label: "Secondary email" },
      { key: "contact_phone", label: "Phone" },
      { key: "location", label: "Location" },
    ],
  },
];

export default async function AdminSettingsPage() {
  const user = await requireAdminPage("/admin/settings");
  const settings = await getSiteSettings();
  const canEdit = canManageSettings(user);

  return (
    <div className="space-y-6">
      <ConsoleHeader
        eyebrow="Website"
        title="Website settings"
        description="The name, wording and contact details visitors see across the website, emails and search results."
        actions={
          <Link href="/account?next=/admin/settings" className={keyClass("paper")}>
            <UserRound aria-hidden /> Your profile and password
          </Link>
        }
      />

      {!canEdit ? (
        <p className="ui-badge inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[12.5px] text-amber-900">
          <Lock aria-hidden className="h-3.5 w-3.5" /> Administrator access required to edit
        </p>
      ) : null}

      <form action={updateSettings} className="space-y-5">
        <div className="grid gap-5 lg:grid-cols-2">
          {SETTING_GROUPS.map((group) => (
            <Panel key={group.title} title={group.title} riveted bodyClassName="space-y-3 px-6 pb-6 pt-4">
              {group.fields.map((field) => (
                <Field key={field.key} label={field.label} hint={field.hint}>
                  <Input
                    name={`setting.${field.key}`}
                    defaultValue={settings[field.key] ?? ""}
                    disabled={!canEdit}
                    className={field.long ? "h-16 py-2" : ""}
                  />
                </Field>
              ))}
            </Panel>
          ))}
        </div>

        {canEdit ? (
          <div className="flex items-center justify-end gap-2">
            <button type="submit" className={keyClass("navy")}>
              <ShieldCheck aria-hidden /> Save settings
            </button>
          </div>
        ) : null}
      </form>
    </div>
  );
}
