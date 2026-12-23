import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Award, BookOpen, ChevronRight, ClipboardCheck, PenLine, Target, TrendingUp } from "lucide-react";
import { JourneyTimeline } from "@/components/journey/journey-timeline";
import { MilestoneList, type Milestone } from "@/components/journey/milestone-card";
import { ReflectionTimeline } from "@/components/journey/reflection-timeline";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { FeaturePending } from "@/components/ui/feature-pending";
import { SOFT_TONES, SoftGroove, SoftStat } from "@/components/learn/soft";
import { getSessionUser } from "@/lib/auth";
import { getPurposeJourney, type PurposeJourney } from "@/db/purpose-journey";
import { getOwnLearnerRecords, type LearnerRecords } from "@/db/learner-records";
import { PRINCIPLE_INFO, goalIsDone } from "@/lib/purpose-journey";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "My Purpose Journey",
  description: "Track your personal development journey through the five principles of purpose.",
};

export default async function JourneyPage() {
  const user = await getSessionUser();
  if (!user) {
    notFound();
  }
  const [journey, records] = await Promise.all([getPurposeJourney(user.profileId, user), getOwnLearnerRecords(user)]);
  if (!journey || !records) return <FeaturePending feature="Your Purpose Journey" />;

  // Soft-clay (neumorphic) page: styles in app/learn/neu-kit.css.
  return (
    <div className="nm-canvas mx-auto max-w-7xl space-y-10 pb-12">
      {/* Hero */}
      <section aria-labelledby="journey-title" className="nm-raised px-6 py-10 text-center sm:px-10 sm:py-14">
        <span className="nm-chip">
          <Target aria-hidden className="nm-text-gold h-4 w-4" />
          Personal Development Journey
        </span>
        <h1 id="journey-title" className="mt-6 font-serif text-4xl font-semibold leading-tight text-navy sm:text-5xl lg:text-6xl">
          Your Purpose Journey
        </h1>
        <ol aria-label="The five principles, in order" className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-1.5 gap-y-3">
          {journey.principles.map((principle, index) => (
            <li key={principle.key} className="flex items-center gap-1.5">
              {index > 0 ? <ChevronRight aria-hidden className="nm-text-muted hidden h-4 w-4 sm:block" /> : null}
              <span className="nm-pill">
                <span aria-hidden className="nm-dot" style={{ color: principle.color }} />
                {principle.name}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Stats Overview */}
      <section aria-label="Journey summary">
        <StatsGrid journey={journey} records={records} />
      </section>

      {/* Main Content */}
      <section aria-labelledby="journey-progress">
        <Tabs defaultValue="timeline" variant="soft" className="w-full">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h2 id="journey-progress" className="font-serif text-3xl font-semibold text-navy">
              Track Your Progress
            </h2>
            <TabsList>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="milestones">Milestones</TabsTrigger>
              <TabsTrigger value="reflections">Reflections</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="timeline" className="mt-6">
            <JourneyTimelineView journey={journey} />
          </TabsContent>

          <TabsContent value="milestones" className="mt-6">
            <MilestonesView journey={journey} records={records} />
          </TabsContent>

          <TabsContent value="reflections" className="mt-6">
            <ReflectionsView records={records} />
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
}

function StatsGrid({ journey, records }: { journey: PurposeJourney; records: LearnerRecords }) {
  const lessonsDone = journey.principles.reduce((sum, principle) => sum + principle.learning.done, 0);
  const lessonsTotal = journey.principles.reduce((sum, principle) => sum + principle.learning.total, 0);
  const instruments = journey.principles.flatMap((principle) => principle.assessments);
  const taken = instruments.filter((instrument) => instrument.result).length;

  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
      <SoftStat
        icon={TrendingUp}
        label="Overall Progress"
        value={`${journey.overall}%`}
        detail={lessonsTotal ? `${lessonsDone}/${lessonsTotal} lessons completed` : "Across the five principles"}
        tone={SOFT_TONES.navy}
        meter={journey.overall}
      />
      <SoftStat
        icon={ClipboardCheck}
        label="Assessments Taken"
        value={instruments.length ? `${taken}/${instruments.length}` : "0"}
        detail="Purpose instruments"
        tone={SOFT_TONES.bronze}
      />
      <SoftStat icon={BookOpen} label="Reflections" value={records.reflectionCount} detail="Personal insights" tone={SOFT_TONES.purple} />
      <SoftStat icon={Award} label="Certificates" value={records.certificates.length} detail="Achievements earned" tone={SOFT_TONES.green} />
    </div>
  );
}

function JourneyTimelineView({ journey }: { journey: PurposeJourney }) {
  const stages = journey.principles.map((principle) => ({
    id: principle.key,
    name: principle.name,
    question: principle.question,
    color: principle.color,
    icon: null,
    progress: principle.score,
    // Every principle stays open in this programme; nothing is locked.
    status: principle.score >= 100 ? ("completed" as const) : ("current" as const),
    completedModules: principle.learning.modules.filter((module) => module.lessonCount > 0 && module.completedCount >= module.lessonCount).length,
    totalModules: principle.learning.modules.length,
    description: principle.focus,
  }));
  // Focus on the first principle, in journey order, that is not yet complete.
  const current = journey.principles.find((principle) => principle.score < 100) ?? journey.principles[journey.principles.length - 1];
  const next = journey.recommendations.find((item) => item.principle === current.key) ?? journey.recommendations[0];

  return (
    <div>
      <JourneyTimeline stages={stages} currentStageId={current.key} />

      <div className="nm-raised mt-10 grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="min-w-0">
          <h3 className="font-serif text-2xl font-semibold text-navy">Your Current Focus: {current.name}</h3>
          <p className="mt-3 leading-relaxed">
            {current.question} {current.focus}
          </p>
          <p className="mt-2 leading-relaxed">
            {current.score}% of the evidence for {current.name} is in place
            {current.learning.total ? ` · ${current.learning.done} of ${current.learning.total} lessons complete` : ""}.
          </p>
          <SoftGroove value={current.score} label={`${current.name} evidence in place`} color={current.color} className="mt-5 max-w-md" />
        </div>
        <Link href={next?.href ?? "/learn/courses"} className="nm-btn nm-btn-primary min-h-12 justify-self-start whitespace-normal px-6 py-3 text-left leading-snug lg:max-w-xs">
          <BookOpen aria-hidden className="h-5 w-5 shrink-0" />
          {next?.title ?? "Continue Learning"}
        </Link>
      </div>
    </div>
  );
}

function milestoneType(href: string): Milestone["type"] {
  if (href.startsWith("/learn/courses")) return "course";
  if (href.startsWith("/learn/instruments")) return "assessment";
  if (href.startsWith("/learn/goals")) return "goal";
  if (href.startsWith("/learn/profile")) return "profile";
  return "reflection";
}

function MilestonesView({ journey, records }: { journey: PurposeJourney; records: LearnerRecords }) {
  const upcoming: Milestone[] = [
    ...journey.recommendations.map((item, index) => ({
      id: `next-${index}`,
      title: item.title,
      description: item.detail,
      type: milestoneType(item.href),
      completedAt: null,
      href: item.href,
      relatedContent: item.principle ? PRINCIPLE_INFO[item.principle].name : undefined,
    })),
    ...records.goals
      .filter((goal) => goal.status === "active" && !goalIsDone(goal))
      .map((goal) => ({
        id: `goal-${goal.id}`,
        title: goal.title,
        description: goal.description ?? "An active goal you are working on with your mentor.",
        type: "goal" as const,
        completedAt: null,
        dueDate: goal.dueAt ?? undefined,
        progress: goal.progress,
        href: "/learn/goals",
      })),
  ];
  const completed: Milestone[] = [
    ...records.certificates.map((certificate) => ({
      id: `certificate-${certificate.id}`,
      title: certificate.title,
      description: certificate.kind === "level" ? "Level certificate issued." : "Course certificate issued.",
      type: "certificate" as const,
      completedAt: certificate.issuedAt,
    })),
    ...journey.principles.flatMap((principle) =>
      principle.assessments.flatMap((instrument) =>
        instrument.result
          ? [{
              id: `assessment-${instrument.slug}`,
              title: instrument.title,
              description: `Latest result: ${instrument.result.band} (score ${instrument.result.score}).`,
              type: "assessment" as const,
              completedAt: instrument.result.createdAt,
              relatedContent: principle.name,
            }]
          : [],
      ),
    ),
    ...records.goals.filter(goalIsDone).map((goal) => ({
      id: `goal-${goal.id}`,
      title: goal.title,
      description: goal.description ?? "Goal achieved.",
      type: "goal" as const,
      completedAt: goal.updatedAt,
    })),
  ].sort((a, b) => (b.completedAt?.getTime() ?? 0) - (a.completedAt?.getTime() ?? 0));
  const milestones = [...upcoming, ...completed];

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p>Your next steps, and the achievements already behind you.</p>
        <span className="nm-chip nm-text-muted">
          {completed.length} of {milestones.length} completed
        </span>
      </div>
      {milestones.length ? (
        <MilestoneList milestones={milestones} />
      ) : (
        <p className="nm-well p-6">No milestones yet. Start your first course or assessment and they will appear here.</p>
      )}
    </div>
  );
}

function ReflectionsView({ records }: { records: LearnerRecords }) {
  const reflections = records.reflections.map((reflection) => ({
    id: String(reflection.id),
    date: reflection.createdAt,
    principle: reflection.principle ?? undefined,
    title: reflection.prompt,
    content: reflection.body,
  }));

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p>
          Your personal reflections and insights throughout your journey.
          {records.reflectionCount > reflections.length ? ` Showing your latest ${reflections.length} of ${records.reflectionCount}.` : ""}
        </p>
        <Link href="/learn/reflections" className="nm-btn">
          <PenLine className="h-4 w-4" aria-hidden /> Write a reflection <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
      {reflections.length ? (
        <ReflectionTimeline reflections={reflections} />
      ) : (
        <p className="nm-well p-6">You have not written a reflection yet. Your reflections appear here as a timeline.</p>
      )}
    </div>
  );
}
