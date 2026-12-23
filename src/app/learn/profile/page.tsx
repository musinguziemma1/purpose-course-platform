import Link from "next/link";
import { notFound } from "next/navigation";
import { Award, Briefcase, CheckCircle2, Compass, Heart, History, Lightbulb, Lock, PenLine, Shield, Target, TrendingUp, User, Users, type LucideIcon } from "lucide-react";
import { VisionBoard } from "@/components/profile/vision-board";
import { PurposeStatement } from "@/components/profile/purpose-statement";
import { PurposeProfileForm } from "@/components/learn/purpose-profile-form";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Avatar } from "@/components/ui/avatar";
import { ToastProvider } from "@/components/ui/toast";
import { FeaturePending } from "@/components/ui/feature-pending";
import { SOFT_MARK, SOFT_TONES, SoftGroove, SoftStat } from "@/components/learn/soft";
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

  // Soft-clay (neumorphic) page: styles in app/learn/neu-kit.css.
  return (
    <ToastProvider>
      <div className="nm-canvas mx-auto max-w-7xl space-y-10 pb-12">
        {/* Profile Header */}
        <section aria-labelledby="profile-title" className="nm-raised p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            {/* The portrait sits in a dimple pressed into a raised knob. Navy, not the default gold, keeps white initials legible. */}
            <div className="nm-knob p-2">
              <div className="nm-dimple p-1.5">
                <Avatar src={user.avatarUrl} fallback={user.fullName || user.email} size="xl" className="bg-none bg-navy" />
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <h1 id="profile-title" className="font-serif text-3xl font-semibold text-navy sm:text-4xl">{user.fullName || "Your Profile"}</h1>
              <p className="nm-text-muted mt-1.5 break-words">{user.email}</p>

              <ul aria-label="Profile summary" className="mt-5 flex flex-wrap gap-3">
                <li className="nm-chip">
                  <User aria-hidden className="h-4 w-4" style={{ color: SOFT_TONES.navy }} />
                  {user.roleName || "Learner"}
                </li>
                <li className="nm-chip">
                  <Award aria-hidden className="h-4 w-4" style={{ color: SOFT_TONES.green }} />
                  {certificateCount} {certificateCount === 1 ? "Certificate" : "Certificates"}
                </li>
                {journey ? (
                  <li className="nm-chip">
                    <TrendingUp aria-hidden className="h-4 w-4" style={{ color: SOFT_TONES.bronze }} />
                    {journey.overall}% Complete
                  </li>
                ) : null}
                <li className="nm-chip">
                  {profile.sharedWithMentor ? (
                    <Users aria-hidden className="h-4 w-4" style={{ color: SOFT_TONES.teal }} />
                  ) : (
                    <Lock aria-hidden className="nm-text-muted h-4 w-4" />
                  )}
                  Version {profile.version} · {profile.sharedWithMentor ? "Shared with your mentor" : "Private to you"}
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Profile Content */}
        <section aria-labelledby="profile-sections">
          <Tabs defaultValue="overview" variant="soft" className="w-full">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <h2 id="profile-sections" className="font-serif text-3xl font-semibold text-navy">Your Purpose Profile</h2>
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="values">Values</TabsTrigger>
                <TabsTrigger value="vision">Vision</TabsTrigger>
                <TabsTrigger value="goals">Goals</TabsTrigger>
                <TabsTrigger value="edit">Edit profile</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="overview" className="space-y-10">
              {profile.purposeStatement ? (
                <PurposeStatement initialStatement={profile.purposeStatement} editable={false} />
              ) : (
                <EmptyCard
                  title="Write your purpose statement"
                  body="Define your unique contribution and calling. Open Edit profile to draft it; every saved version is kept."
                />
              )}

              <div className="grid gap-8 lg:grid-cols-2">
                <ListCard title="Core Values" items={profile.coreValues} withIcons emptyText="Name at least three core values in Edit profile." />
                <ListCard title="Key Strengths" items={profile.strengths} emptyText="Name at least three strengths in Edit profile." />
              </div>

              <ProfileStats profile={profile} records={records} />
            </TabsContent>

            <TabsContent value="values" className="space-y-6">
              <div className="nm-raised p-6 sm:p-8">
                <div className="mb-8">
                  <h3 className="font-serif text-2xl font-semibold text-navy">Values in Detail</h3>
                  <p className="nm-text-muted mt-2">Who you are, in your own words: the identity, values and gifts you have named.</p>
                </div>
                {profile.identityStatement ? (
                  <blockquote className="nm-well relative mb-10 py-5 pl-8 pr-6 font-serif text-lg italic leading-relaxed text-navy">
                    <span aria-hidden className="absolute inset-y-5 left-4 w-1 rounded-full" style={{ backgroundColor: SOFT_MARK }} />
                    {profile.identityStatement}
                  </blockquote>
                ) : null}
                <div className="grid gap-6 md:grid-cols-2">
                  <ListCard title="Core Values" items={profile.coreValues} withIcons emptyText="No core values yet." bare />
                  <ListCard title="Strengths" items={profile.strengths} emptyText="No strengths yet." bare />
                  <ListCard title="Interests" items={profile.interests} emptyText="No interests yet." bare />
                  <ListCard title="Skills" items={profile.skills} emptyText="No skills yet." bare />
                  <ListCard title="Areas to develop" items={profile.developmentAreas} emptyText="No development areas yet." bare />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="vision" className="space-y-6">
              <div className="nm-raised p-6 sm:p-8">
                <VisionBoard items={visionItems(profile, records)} editable={false} />
                <p className="nm-text-muted mt-8 text-sm">
                  Your vision comes from your Purpose Profile and active goals. Update it in{" "}
                  <span className="font-semibold text-navy">Edit profile</span> or on{" "}
                  <Link href="/learn/goals" className="font-semibold text-navy underline decoration-gold decoration-2 underline-offset-2">
                    your goals
                  </Link>
                  .
                </p>
              </div>
            </TabsContent>

            <TabsContent value="goals" className="space-y-6">
              <GoalsSection records={records} />
            </TabsContent>

            <TabsContent value="edit" className="space-y-8">
              <div className="grid gap-8 xl:grid-cols-[1fr_19rem] xl:items-start">
                <PurposeProfileForm profileId={user.profileId} initial={initial} version={profile.version} sharedWithMentor={profile.sharedWithMentor} />
                <section aria-labelledby="purpose-history" className="nm-card p-5 sm:p-6 xl:sticky xl:top-24">
                  <div className="flex items-center gap-3">
                    <span className="nm-knob h-10 w-10">
                      <History aria-hidden className="nm-text-gold h-4 w-4" />
                    </span>
                    <h2 id="purpose-history" className="font-serif text-[1.2rem] leading-snug text-navy">How your purpose has evolved</h2>
                  </div>
                  <div className="mt-5">
                    {statements.length ? (
                      <ol className="relative space-y-5 pl-8">
                        <span aria-hidden className="nm-rail absolute bottom-2 left-[9px] top-2 w-1.5" />
                        {statements.slice(0, 6).map((entry) => (
                          <li key={entry.version} className="relative">
                            <span aria-hidden className="nm-pebble absolute -left-8 top-0">
                              <span className="nm-dot" style={{ color: SOFT_MARK }} />
                            </span>
                            <p className="nm-text-muted text-[12px] font-semibold uppercase tracking-[0.1em]">
                              Version {entry.version} · {formatDate(entry.createdAt)}
                            </p>
                            <p className="mt-1 font-serif text-[15px] italic leading-relaxed text-navy">“{entry.purposeStatement}”</p>
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <p className="nm-well-sm p-4 text-[14px]">Once you save a purpose statement, each version appears here so you can see how your clarity grows.</p>
                    )}
                  </div>
                </section>
              </div>
              <Link href="/learn/journey" className="nm-btn">
                <Compass className="h-4 w-4" aria-hidden /> View my journey
              </Link>
            </TabsContent>
          </Tabs>
        </section>
      </div>
    </ToastProvider>
  );
}

function EmptyCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="nm-well p-10 text-center">
      <span className="nm-knob mx-auto h-14 w-14">
        <PenLine className="nm-text-gold h-6 w-6" aria-hidden />
      </span>
      <p className="mt-5 font-serif text-xl font-semibold text-navy">{title}</p>
      <p className="nm-text-muted mx-auto mt-2 max-w-md text-sm">{body}</p>
    </div>
  );
}

/** A named list from the Purpose Profile. Values get the matching icon; no invented scores. */
function ListCard({ title, items, emptyText, withIcons = false, bare = false }: { title: string; items: string[]; emptyText: string; withIcons?: boolean; bare?: boolean }) {
  const named = items.map((item) => item.trim()).filter(Boolean);
  return (
    <div className={bare ? "" : "nm-card p-6 sm:p-7"}>
      <h3 className={bare ? "mb-4 font-serif text-xl font-semibold text-navy" : "mb-6 font-serif text-2xl font-semibold text-navy"}>{title}</h3>
      {named.length ? (
        <ul className="flex flex-wrap gap-3">
          {named.map((item, index) => {
            const Icon = withIcons ? valueIcon(item) : null;
            // Principle colour marks the pill; the text stays ink so it reads on clay.
            const color = VALUE_COLORS[index % VALUE_COLORS.length];
            return (
              <li key={`${item}-${index}`} className="nm-pill">
                {Icon ? <Icon className="h-4 w-4" aria-hidden style={{ color }} /> : <span aria-hidden className="nm-dot h-2 w-2" style={{ color }} />}
                {item}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="nm-text-muted text-sm">{emptyText}</p>
      )}
    </div>
  );
}

function ProfileStats({ profile, records }: { profile: PurposeProfileRecord; records: LearnerRecords }) {
  const activeGoals = records.goals.filter((goal) => goal.status === "active" && !goalIsDone(goal)).length;
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
      <SoftStat icon={Target} label="Active Goals" value={activeGoals} tone={SOFT_TONES.navy} />
      <SoftStat icon={Heart} label="Reflections" value={records.reflectionCount} tone={SOFT_TONES.rose} />
      <SoftStat icon={Briefcase} label="Skills Named" value={profile.skills.filter((skill) => skill.trim()).length} tone={SOFT_TONES.purple} />
      <SoftStat icon={Award} label="Certificates" value={records.certificates.length} tone={SOFT_TONES.green} />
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
    <div className="nm-raised p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-serif text-2xl font-semibold text-navy">Personal Goals</h3>
        <Link href="/learn/goals" className="nm-btn">
          <Target className="h-4 w-4" aria-hidden /> Manage goals
        </Link>
      </div>
      {records.goals.length ? (
        <ul className="space-y-5">
          {records.goals.map((goal) => {
            const done = goalIsDone(goal);
            return (
              <li key={goal.id} className="nm-well p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-navy">{goal.title}</p>
                    {goal.description ? <p className="mt-1 text-sm">{goal.description}</p> : null}
                  </div>
                  <span className="nm-pill nm-chip-sm capitalize" style={done ? { color: SOFT_TONES.green } : undefined}>
                    {done ? <CheckCircle2 aria-hidden className="h-3.5 w-3.5" /> : null}
                    {done ? "achieved" : goal.status}
                  </span>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <SoftGroove value={goal.progress} label={`${goal.title} progress`} color={done ? SOFT_TONES.green : SOFT_MARK} className="flex-1" />
                  <span className="w-12 text-right text-sm font-semibold tabular-nums text-navy">{goal.progress}%</span>
                </div>
                {goal.dueAt ? <p className="nm-text-muted mt-2 text-xs">Review by {formatDate(goal.dueAt)}</p> : null}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="nm-well p-6">
          No goals yet. Set your first goal with your mentor on{" "}
          <Link href="/learn/goals" className="font-semibold text-navy underline decoration-gold decoration-2 underline-offset-2">
            the goals page
          </Link>
          .
        </p>
      )}
    </div>
  );
}
