import type { AssessmentItem, LessonContent, LessonDepth } from "../types";

/** FNV-1a: a small, stable string hash, so an item's answer position never changes between syncs. */
function stableHash(text: string): number {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index++) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/**
 * A scored item: the prompt, four options, the index of the correct option as
 * written and why it is correct.
 *
 * Authors naturally put the right answer first more often than not, and the
 * quiz player shows options in stored order. So the options are rotated (their
 * relative order kept) to put the correct one at a position derived from the
 * prompt. Answer positions come out evenly spread and unpredictable, yet
 * identical on every sync. The explanations never name a letter, so a rotation
 * cannot contradict them.
 */
export const q = (
  prompt: string,
  options: AssessmentItem["options"],
  correctIndex: AssessmentItem["correctIndex"],
  explanation: string,
): AssessmentItem => {
  const target = (stableHash(prompt) % 4) as AssessmentItem["correctIndex"];
  const shift = (correctIndex - target + 4) % 4;
  const rotated = options.map((_, index) => options[(index + shift) % 4]) as AssessmentItem["options"];
  return { prompt, options: rotated, correctIndex: target, explanation };
};

/** A taught lesson for one key learning area. */
export const lesson = (content: LessonContent): LessonContent => content;

/** The depth layer for one lesson: deeper teaching, a story, a tool, pitfalls and group questions. */
export const depth = (layer: LessonDepth): LessonDepth => layer;
