import Link from "next/link";
import { notFound } from "next/navigation";
import { Award, Briefcase, Compass, Heart, History, Lightbulb, Lock, PenLine, Shield, Sparkles, Target, TrendingUp, User, Users, type LucideIcon } from "lucide-react";
import { VisionBoard } from "@/components/profile/vision-board";
import { PurposeStatement } from "@/components/profile/purpose-statement";
import { PurposeProfileForm } from "@/components/learn/purpose-profile-form";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Avatar } from "@/components/ui/avatar";
import { ToastProvider } from "@/components/ui/toast";
import { FeaturePending } from "@/components/ui/feature-pending";
import { Chip, DeskHeading, EmptyDesk, Groove, LeatherChip, Panel, StatPlaque, Stamp, btn, statusTone } from "@/components/learn/kit";
import { getSessionUser } from "@/lib/auth";
import { getOwnPurposeProfile, getPurposeJourney, getPurposeProfileHistory, type PurposeProfileRecord } from "@/db/purpose-journey";
import { getOwnLearnerRecords, type LearnerRecords } from "@/db/learner-records";
import { PRINCIPLE_INFO, goalIsDone } from "@/lib/purpose-journey";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "My Purpose Profile",
  description: "Your comprehensive profile including values, strengths, vision, and purpose statement.",
};

/* Same icons as getValueIcon in values-chart (a client module, so not callable from this server page). */
const VALUE_ICONS: Record<string, LucideIcon> = { integrity: Shield, growth: TrendingUp, compassion: Heart, excellence: Target, innovation: Lightbulb, community: Users };
const valueIcon = (name: string) => VALUE_ICONS[name.toLowerCase()] ?? Target;

const VALUE_COLORS = [PRINCIPLE_INFO.identity.color, PRINCIPLE_INFO.source.color, PRINCIPLE_INFO.purpose.color, PRINCIPLE_INFO.potential.color, PRINCIPLE_INFO.destiny.color];

export default async function ProfilePage() {
  const user = await getSessionUser();
  if (!user) {
    notFound();
  }
  const [profile, history, records, journey] = await Promise.all([
    getOwnPurposeProfile(user),
    getPurposeProfileHistory(user.profileId, user),
    getOwnLearnerRecords(user),
    getPurposeJourney(user.profileId, user),
  ]);
  if (!profile || !records) return <FeaturePending feature="Your Purpose Profile" />;

  const initial: Record<string, string> = {
    identityStatement: profile.identityStatement ?? "", coreValues: profile.coreValues.join("\n"), strengths: profile.strengths.join("\n"),
    interests: profile.interests.join("\n"), story: profile.story ?? "", influences: profile.influences ?? "",
    purposeStatement: profile.purposeStatement ?? "", contribution: profile.contribution ?? "", skills: profile.skills.join("\n"),
    developmentAreas: profile.developmentAreas.join("\n"), developmentObjectives: profile.developmentObjectives ?? "",
    vision: profile.vision ?? "", careerDirection: profile.careerDirection ?? "", impactAspirations: profile.impactAspirations ?? "",
  };
  const statements = history.filter((entry) => entry.purposeStatement);
  const certificateCount = records.certificates.length;

  // Scholarly skeuomorphism: the learner kit in app/learn/learn-kit.css.
  return (
    <ToastProvider>
      <div className="lk-focus space-y-7">
        {/* The leather cover, with the learner's portrait in a brass bezel. */}
        <header className="lk-leather px-6 py-8 sm:px-9 sm:py-10">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            {/* Navy, not the default gold, keeps white initials legible. */}
            <span className="lk-portrait">
              <Avatar src={user.avatarUrl} fallback={user.fullName || user.email} size="xl" className="h-20 w-20 bg-none bg-navy text-2xl" />
            </span>

            <div className="w-full min-w-0 flex-1">
              <p className="lk-eyebrow">Purpose profile</p>
              <h1 className="lk-foil mt-3 font-serif text-[2.1rem] leading-[1.06] tracking-tight sm:text-[2.65rem]">{user.fullName || "Your profile"}</h1>
              <p className="mt-2 break-words text-[15px] text-paper/80">{user.email}</p>

              <ul aria-label="Profile summary" className="mt-4 flex flex-wrap gap-2">
                <li>
                  <LeatherChip icon={User}>{user.roleName || "Learner"}</LeatherChip>
                </li>
                <li>
                  <LeatherChip icon={Award}>
                    {certificateCount} {certificateCount === 1 ? "certificate" : "certificates"}
                  </LeatherChip>
                </li>
                {journey ? (
                  <li>
                    <LeatherChip icon={TrendingUp}>{journey.overall}% complete</LeatherChip>
                  </li>
                ) : null}
                <li>
                  <LeatherChip icon={profile.sharedWithMentor ? Users : Lock}>
                    Version {profile.version} · {profile.sharedWithMentor ? "Shared with your mentor" : "Private to you"}
                  </LeatherChip>
                </li>
              </ul>
            </div>
          </div>
        </header>

        <section aria-labelledby="profile-sections">
          <Tabs defaultValue="overview" variant="binder" className="w-full">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <div className="min-w-[14rem] flex-1">
                <DeskHeading id="profile-sections">Your purpose profile</DeskHeading>
              </div>
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="values">Values</TabsTrigger>
                <TabsTrigger value="vision">Vision</TabsTrigger>
                <TabsTrigger value="goals">Goals</TabsTrigger>
                <TabsTrigger value="edit">Edit profile</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="overview" className="mt-6 space-y-6">
              {profile.purposeStatement ? (
                <PurposeStatement initialStatement={profile.purposeStatement} editable={false} />
              ) : (
                <EmptyDesk
                  icon={PenLine}
                  title="Write your purpose statement"
                  description="Define your unique contribution and calling. Open Edit profile to draft it; every saved version is kept."
                />
              )}

              <div className="grid gap-6 lg:grid-cols-2">
                <Panel title="Core values" icon={Heart} headingLevel={3}>
                  <TagList items={profile.coreValues} withIcons emptyText="Name at least three core values in Edit profile." />
                </Panel>
                <Panel title="Key strengths" icon={Sparkles} headingLevel={3}>
                  <TagList items={profile.strengths} emptyText="Name at least three strengths in Edit profile." />
                </Panel>
              </div>

              <ProfileStats profile={profile} records={records} />
            </TabsContent>

            <TabsContent value="values" className="mt-6">
              <Panel title="Values in detail" kicker="In your own words" icon={Heart} headingLevel={3} stacked>
                <p className="text-[14px] text-stone-600">The identity, values and gifts you have named.</p>
                {profile.identityStatement ? (
                  <blockquote className="lk-well mt-5 border-l-4 border-l-gold px-5 py-4 font-serif text-[1.1rem] italic leading-relaxed text-navy">
                    {profile.identityStatement}
                  </blockquote>
                ) : null}
                <div className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-2">
                  <TagGroup title="Core values" items={profile.coreValues} withIcons emptyText="No core values yet." />
                  <TagGroup title="Strengths" items={profile.strengths} emptyText="No strengths yet." />
                  <TagGroup title="Interests" items={profile.interests} emptyText="No interests yet." />
                  <TagGroup title="Skills" items={profile.skills} emptyText="No skills yet." />
                  <TagGroup title="Areas to develop" items={profile.developmentAreas} emptyText="No development areas yet." />
                </div>
              </Panel>
            </TabsContent>

            <TabsContent value="vision" className="mt-6">
              <Panel>
                <VisionBoard items={visionItems(profile, records)} editable={false} />
                <p className="mt-6 text-[14px] text-stone-600">
                  Your vision comes from your Purpose Profile and active goals. Update it in <span className="font-semibold text-navy">Edit profile</span> or on{" "}
                  <Link href="/learn/goals" className="font-semibold text-navy underline decoration-gold decoration-2 underline-offset-2">
                    your goals
                  </Link>
                  .
                </p>
              </Panel>
            </TabsContent>

            <TabsContent value="goals" className="mt-6">
              <GoalsSection records={records} />
            </TabsContent>

            <TabsContent value="edit" className="mt-6 space-y-6">
              <div className="grid gap-6 xl:grid-cols-[1fr_19rem] xl:items-start">
                <PurposeProfileForm profileId={user.profileId} initial={initial} version={profile.version} sharedWithMentor={profile.sharedWithMentor} />
                <Panel title="How your purpose has evolved" icon={History} headingLevel={3} className="xl:sticky xl:top-24" bodyClassName="px-5 pb-4 pt-2 sm:px-6">
                  {statements.length ? (
                    <ol className="lk-ledger">
                      {statements.slice(0, 6).map((entry) => (
                        <li key={entry.version} className="py-3.5">
                          <p className="lk-kicker">
                            Version {entry.version} · {formatDate(entry.createdAt)}
                          </p>
                          <p className="mt-1 font-serif text-[15px] italic leading-relaxed text-navy">“{entry.purposeStatement}”</p>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p className="lk-well mt-2 p-4 text-[14px] text-stone-600">Once you save a purpose statement, each version appears here so you can see how your clarity grows.</p>
                  )}
                </Panel>
              </div>
              <Link href="/learn/journey" className={btn.paper}>
                <Compass className="h-4 w-4" aria-hidden /> View my journey
              </Link>
            </TabsContent>
          </Tabs>
        </section>
      </div>
    </ToastProvider>
  );
}

/** A named list from the Purpose Profile as embossed paper labels. Values get the matching icon; no invented scores. */
function TagList({ items, emptyText, withIcons = false }: { items: string[]; emptyText: string; withIcons?: boolean }) {
  const named = items.map((item) => item.trim()).filter(Boolean);
  if (!named.length) return <p className="text-[14px] text-stone-600">{emptyText}</p>;
  return (
    <ul className="flex flex-wrap gap-2.5">
      {named.map((item, index) => {
        const Icon = withIcons ? valueIcon(item) : null;
        // The principle colour marks the label; the text stays navy so it always reads.
        const color = VALUE_COLORS[index % VALUE_COLORS.length];
        return (
          <li key={`${item}-${index}`} className="lk-chip min-h-9 max-w-full whitespace-normal rounded-[1.125rem] px-3.5 py-1.5 text-[14px] text-navy">
            {Icon ? (
              <Icon aria-hidden className="h-4 w-4 shrink-0" style={{ color }} />
            ) : (
              <span aria-hidden className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: color }} />
            )}
            <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
          </li>
        );
      })}
    </ul>
  );
}

function TagGroup({ title, ...list }: { title: string; items: string[]; emptyText: string; withIcons?: boolean }) {
  return (
    <div>
      <h4 className="mb-3 font-serif text-[1.1rem] text-navy">{title}</h4>
      <TagList {...list} />
    </div>
  );
}

function ProfileStats({ profile, records }: { profile: PurposeProfileRecord; records: LearnerRecords }) {
  const activeGoals = records.goals.filter((goal) => goal.status === "active" && !goalIsDone(goal)).length;
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <StatPlaque icon={Target} label="Active goals" value={activeGoals} href="/learn/goals" />
      <StatPlaque icon={PenLine} label="Reflections" value={records.reflectionCount} href="/learn/reflections" />
      <StatPlaque icon={Briefcase} label="Skills named" value={profile.skills.filter((skill) => skill.trim()).length} />
      <StatPlaque icon={Award} label="Certificates" value={records.certificates.length} href="/learn/certificates" />
    </div>
  );
}

/** Vision cards from the profile's own words and the learner's active goals. */
function visionItems(profile: PurposeProfileRecord, records: LearnerRecords) {
  const items: { id: string; title: string; description?: string; category: "career" | "personal" | "impact"; targetDate?: Date }[] = [];
  if (profile.vision) items.push({ id: "vision", title: "My vision", description: profile.vision, category: "personal" });
  if (profile.careerDirection) items.push({ id: "career", title: "Career and life direction", description: profile.careerDirection, category: "career" });
  if (profile.impactAspirations) items.push({ id: "impact", title: "The impact I want to make", description: profile.impactAspirations, category: "impact" });
  for (const goal of records.goals.filter((entry) => entry.status === "active" && !goalIsDone(entry))) {
    items.push({ id: `goal-${goal.id}`, title: goal.title, description: goal.description ?? undefined, category: "personal", targetDate: goal.dueAt ?? undefined });
  }
  return items;
}

function GoalsSection({ records }: { records: LearnerRecords }) {
  return (
    <Panel
      title="Personal goals"
      icon={Target}
      headingLevel={3}
      stacked
      action={
        <Link href="/learn/goals" className={`${btn.paper} ${btn.sm}`}>
          <Target className="h-4 w-4" aria-hidden /> Manage goals
        </Link>
      }
    >
      {records.goals.length ? (
        <ul className="space-y-4">
          {records.goals.map((goal, index) => {
            const done = goalIsDone(goal);
            return (
              <li key={goal.id} className="lk-well p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[15px] font-semibold text-navy">{goal.title}</p>
                    {goal.description ? <p className="mt-1 text-[14px] leading-relaxed text-stone-600">{goal.description}</p> : null}
                  </div>
                  {done ? (
                    <Stamp>Achieved</Stamp>
                  ) : (
                    <Chip tone={goal.status === "active" ? "gold" : statusTone(goal.status)} className="capitalize">
                      {goal.status}
                    </Chip>
                  )}
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <Groove
                    value={goal.progress}
                    label={`${goal.title} progress`}
                    color={done ? PRINCIPLE_INFO.source.color : undefined}
                    index={Math.min(index, 6)}
                    className="flex-1"
                  />
                  <span className="w-10 text-right text-[13px] font-semibold tabular-nums text-navy">{goal.progress}%</span>
                </div>
                {goal.dueAt ? <p className="mt-2 text-[12px] uppercase tracking-[0.08em] text-stone-600">Review by {formatDate(goal.dueAt)}</p> : null}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="lk-well p-5 text-[14px] text-stone-700">
          No goals yet. Set your first goal with your mentor on{" "}
          <Link href="/learn/goals" className="font-semibold text-navy underline decoration-gold decoration-2 underline-offset-2">
            the goals page
          </Link>
          .
        </p>
      )}
    </Panel>
  );
}
