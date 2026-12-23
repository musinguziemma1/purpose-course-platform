import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Award, BookOpen, ClipboardCheck, Compass, Flag, NotebookPen, PenLine } from "lucide-react";
import { JourneyTimeline } from "@/components/journey/journey-timeline";
import { MilestoneList, type Milestone } from "@/components/journey/milestone-card";
import { ReflectionTimeline } from "@/components/journey/reflection-timeline";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { FeaturePending } from "@/components/ui/feature-pending";
import { BrassDial, Chip, DeskHeading, EmptyDesk, Groove, LearnHero, Panel, StatPlaque, btn } from "@/components/learn/kit";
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

  // Scholarly skeuomorphism: the learner kit in app/learn/learn-kit.css.
  return (
    <div className="lk-focus space-y-7">
      <LearnHero
        eyebrow="Personal development journey"
        title="Your Purpose Journey"
        description="Your progress through the five principles of purpose, from who you are to where you are going."
        meta={
          <ol aria-label="The five principles, in order" className="flex flex-wrap gap-2">
            {journey.principles.map((principle) => (
              <li key={principle.key} className="lk-chip-leather">
                {/* A paper ring keeps the navy Identity mark visible on the leather. */}
                <span aria-hidden className="h-2.5 w-2.5 rounded-full ring-2 ring-paper/80" style={{ backgroundColor: principle.color }} />
                {principle.name}
              </li>
            ))}
          </ol>
        }
        aside={<BrassDial value={journey.overall} label="Overall progress" caption="Overall progress" />}
      />

      <section aria-label="Journey summary">
        <StatsGrid journey={journey} records={records} />
      </section>

      <section aria-labelledby="journey-progress">
        <Tabs defaultValue="timeline" variant="binder" className="w-full">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <div className="min-w-[14rem] flex-1">
              <DeskHeading id="journey-progress">Track your progress</DeskHeading>
            </div>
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
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <StatPlaque
        icon={BookOpen}
        label="Lessons completed"
        value={lessonsTotal ? `${lessonsDone}/${lessonsTotal}` : "0"}
        hint="Across the five principles"
        href="/learn/courses"
      />
      <StatPlaque
        icon={ClipboardCheck}
        label="Assessments taken"
        value={instruments.length ? `${taken}/${instruments.length}` : "0"}
        hint="Purpose instruments"
        href="/learn/instruments"
      />
      <StatPlaque icon={PenLine} label="Reflections" value={records.reflectionCount} hint="Personal insights" href="/learn/reflections" />
      <StatPlaque icon={Award} label="Certificates" value={records.certificates.length} hint="Achievements earned" href="/learn/certificates" />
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

      <Panel title={current.name} kicker="Your current focus" icon={Compass} headingLevel={3} stacked className="mt-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div className="min-w-0">
            <p className="lk-question text-[1.05rem]">{current.question}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-stone-700">{current.focus}</p>
            <p className="mt-2 text-[14px] leading-relaxed text-stone-600">
              {current.score}% of the evidence for {current.name} is in place
              {current.learning.total ? ` · ${current.learning.done} of ${current.learning.total} lessons complete` : ""}.
            </p>
            <div className="mt-4 flex max-w-md items-center gap-3">
              <Groove value={current.score} label={`${current.name} evidence in place`} color={current.color} className="flex-1" />
              <span className="w-10 text-right text-[13px] font-semibold tabular-nums text-navy">{current.score}%</span>
            </div>
          </div>
          <Link
            href={next?.href ?? "/learn/courses"}
            className={`${btn.brass} min-h-12 justify-self-start whitespace-normal rounded-2xl py-3 text-left leading-snug lg:max-w-xs`}
          >
            <BookOpen aria-hidden className="h-5 w-5 shrink-0" />
            {next?.title ?? "Continue learning"}
            <ArrowRight aria-hidden className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </Panel>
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

  if (!milestones.length) {
    return (
      <EmptyDesk
        icon={Flag}
        title="No milestones yet"
        description="Start your first course or assessment and your milestones will appear here."
        action={
          <Link href="/learn/courses" className={btn.navy}>
            <BookOpen aria-hidden className="h-4 w-4" /> Browse courses
          </Link>
        }
      />
    );
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[15px] text-stone-700">Your next steps, and the achievements already behind you.</p>
        <Chip tone="gold">
          {completed.length} of {milestones.length} completed
        </Chip>
      </div>
      <MilestoneList milestones={milestones} />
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

  if (!reflections.length) {
    return (
      <EmptyDesk
        icon={NotebookPen}
        title="No reflections yet"
        description="Your reflections appear here, month by month, as you write them."
        action={
          <Link href="/learn/reflections" className={btn.navy}>
            <PenLine aria-hidden className="h-4 w-4" /> Write your first reflection
          </Link>
        }
      />
    );
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-2xl text-[15px] text-stone-700">
          Your personal reflections and insights throughout your journey.
          {records.reflectionCount > reflections.length ? ` Showing your latest ${reflections.length} of ${records.reflectionCount}.` : ""}
        </p>
        <Link href="/learn/reflections" className={btn.paper}>
          <PenLine className="h-4 w-4" aria-hidden /> Write a reflection <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
      <ReflectionTimeline reflections={reflections} />
    </div>
  );
}
