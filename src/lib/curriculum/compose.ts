import type { AcademicCapstone, AcademicModule } from "../academic-programmes";
import type { WorkbookArea } from "./types";

/*
 * Turns workbook text and authored content into what learners read. Output
 * uses only the markdown the lesson page renders (src/lib/markdown.tsx):
 * ## / ### headings, > quotes, - and 1. lists, --- rules and :::callout.
 */

const INTEGRATION_AREA: WorkbookArea = {
  title: "Roundtable Integration: Putting the Four Together",
  description: "Bringing the module's four topics together in one real decision, practised in your roundtable and reviewed with your accountability partner.",
};

/** The key learning area a lesson teaches. YouLead! modules add a fifth, integrating lesson. */
export function lessonArea(module: AcademicModule, lessonIndex: number): WorkbookArea {
  return module.keyAreas[lessonIndex] ?? INTEGRATION_AREA;
}

const paragraphs = (...blocks: (string | false | null | undefined)[]) => blocks.filter(Boolean).join("\n\n");

/** How each programme names the parts of a lesson, following its direction and session format. */
type LessonVoice = { story: string; tool: string; pitfalls: string; discussion: string; discussionIntro: string };

const VOICES: Record<string, LessonVoice> = {
  "purpose-program-adults": {
    story: "Case study",
    tool: "Tool",
    pitfalls: "Common misreadings",
    discussion: "For your group dialogue",
    discussionIntro: "Discuss these with your cohort, then capture your own answers in your journal:",
  },
  "purpose-program-schools": {
    story: "Story time",
    tool: "Try it",
    pitfalls: "Watch out!",
    discussion: "Peer circle",
    discussionIntro: "Talk about these with your class or club. Listen to everyone, then write your own answer in your journal:",
  },
  youlead: {
    story: "Leadership case",
    tool: "Leader's toolkit",
    pitfalls: "Leadership traps",
    discussion: "Roundtable",
    discussionIntro: "Bring these to your peer roundtable, then review your answers with your accountability partner:",
  },
  "purpose-to-peace": {
    story: "Case from the community",
    tool: "Peace practice",
    pitfalls: "Do no harm",
    discussion: "Dialogue circle",
    discussionIntro: "Explore these in your dialogue circle. Speak from your own experience and keep what others share in confidence:",
  },
};

const DEFAULT_VOICE = VOICES["purpose-program-adults"];

/** Every lesson closes its teaching with questions learners answer for themselves. */
export const CHECK_HEADING = "Check your understanding";

export function lessonBody(programmeSlug: string, module: AcademicModule, lessonIndex: number): string {
  const lesson = module.content.lessons[lessonIndex];
  const core = module.content.core[lessonIndex];
  const layer = module.content.depth[lessonIndex];
  const voice = VOICES[programmeSlug] ?? DEFAULT_VOICE;
  const area = lessonArea(module, lessonIndex);
  const isFirst = lessonIndex === 0;
  const isLast = lessonIndex === module.content.lessons.length - 1;
  return paragraphs(
    isFirst && `## Welcome to ${module.code} – ${module.title}`,
    isFirst && module.introduction,
    isFirst && "**By the end of this module you will be able to:**",
    isFirst && module.objectives.map((objective, index) => `${index + 1}. ${objective}`).join("\n"),
    isFirst && "---",
    `## ${area.title}`,
    `> ${area.description}`,
    "**In this lesson you will:**",
    core.objectives.map((objective) => `- ${objective}`).join("\n"),
    core.hook,
    ...core.sections.flatMap((section) => [`### ${section.heading}`, section.body]),
    "### In practice",
    lesson.inPractice.map((item) => `- ${item}`).join("\n"),
    `### ${voice.story}`,
    layer.story,
    `### ${voice.tool}: ${layer.tool.name}`,
    layer.tool.steps.map((step, index) => `${index + 1}. ${step}`).join("\n"),
    `:::callout ${core.insight}`,
    `### ${voice.pitfalls}`,
    layer.pitfalls.map((pitfall) => `- ${pitfall}`).join("\n"),
    `### ${CHECK_HEADING}`,
    core.check.map((question, index) => `${index + 1}. ${question}`).join("\n"),
    `### ${voice.discussion}`,
    voice.discussionIntro,
    layer.discussion.map((question) => `- ${question}`).join("\n"),
    isLast && "---",
    isLast && "### Reflect and record",
    isLast && "Take quiet time to answer your workbook reflections in your journal:",
    isLast && module.reflections.map((reflection) => `- ${reflection}`).join("\n"),
    isLast && "### Looking ahead",
    isLast && module.nextModule,
  );
}

/** The module's written assessment: the workbook's five questions and its two reflections. */
export function moduleAssignmentBrief(module: AcademicModule): string {
  return [
    module.output ? `Output: ${module.output}.` : null,
    `Complete the ${module.code} module assessment from your workbook. Answer each question in full sentences, drawing on the lessons and on your own experience:`,
    module.assessmentQuestions.map((question, index) => `${index + 1}. ${question}`).join("\n"),
    "Then respond in your journal to the two workbook reflection prompts:",
    module.reflections.map((reflection) => `- ${reflection}`).join("\n"),
    "Your mentor or facilitator reviews your answers for understanding, honest reflection and a practical commitment you will act on.",
  ]
    .filter(Boolean)
    .join("\n\n");
}

export function capstoneBrief(capstone: AcademicCapstone): string {
  return [
    capstone.introduction,
    capstone.prompts.map((prompt, index) => `${index + 1}. ${prompt}`).join("\n"),
    "Submit your completed portfolio for review and sign-off by your mentor or facilitator.",
  ].join("\n\n");
}
