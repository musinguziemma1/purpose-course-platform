import type { AuthoredModule, LessonCore, LessonDepth, ModuleContent } from "../types";
import { LESSON_CORE } from "../core";
import { LESSON_DEPTH } from "../depth";
import { ADULTS_LEVEL_1 } from "./adults-l1";
import { ADULTS_LEVEL_2 } from "./adults-l2";
import { ADULTS_LEVEL_3 } from "./adults-l3";
import { PEACE_LEVEL_1 } from "./peace-l1";
import { PEACE_LEVEL_2 } from "./peace-l2";
import { PEACE_LEVEL_3 } from "./peace-l3";
import { SCHOOLS_LEVEL_1 } from "./schools-l1";
import { SCHOOLS_LEVEL_2 } from "./schools-l2";
import { SCHOOLS_LEVEL_3 } from "./schools-l3";
import { YOULEAD_LEVEL_1 } from "./youlead-l1";
import { YOULEAD_LEVEL_2 } from "./youlead-l2";
import { YOULEAD_LEVEL_3 } from "./youlead-l3";

/*
 * Authored teaching content for every module, keyed "<programme slug>/<module code>".
 * Each module has one lesson per key learning area (YouLead! adds a fifth,
 * integrating roundtable lesson), five quiz items and its share of the level
 * examination: four items in five-module levels, five in shorter levels.
 * Every lesson takes its core teaching from ../core (objectives, opening, one
 * section per strand of its topic, checks and insight) and a depth layer from
 * ../depth (story, tool, pitfalls and group-session questions in the
 * programme's own voice).
 */
const byProgramme: Record<string, Record<string, AuthoredModule>[]> = {
  "purpose-program-adults": [ADULTS_LEVEL_1, ADULTS_LEVEL_2, ADULTS_LEVEL_3],
  "purpose-program-schools": [SCHOOLS_LEVEL_1, SCHOOLS_LEVEL_2, SCHOOLS_LEVEL_3],
  youlead: [YOULEAD_LEVEL_1, YOULEAD_LEVEL_2, YOULEAD_LEVEL_3],
  "purpose-to-peace": [PEACE_LEVEL_1, PEACE_LEVEL_2, PEACE_LEVEL_3],
};

const within = (count: number, min: number, max: number) => count >= min && count <= max;

function coreFor(key: string, authored: AuthoredModule): LessonCore[] {
  const core: LessonCore[] | undefined = LESSON_CORE[key];
  if (!core || core.length !== authored.lessons.length) {
    throw new Error(`${key}: expected ${authored.lessons.length} lesson cores, found ${core?.length ?? 0}`);
  }
  for (const [index, lesson] of core.entries()) {
    const complete =
      within(lesson.objectives.length, 2, 4) &&
      lesson.hook.trim() &&
      within(lesson.sections.length, 2, 6) &&
      lesson.sections.every((section) => section.heading.trim() && section.body.trim()) &&
      within(lesson.check.length, 2, 4) &&
      lesson.insight.trim();
    if (!complete) throw new Error(`${key}: lesson ${index + 1} core is incomplete`);
  }
  return core;
}

function depthFor(key: string, authored: AuthoredModule): LessonDepth[] {
  const depth: LessonDepth[] | undefined = LESSON_DEPTH[key];
  if (!depth || depth.length !== authored.lessons.length) {
    throw new Error(`${key}: expected ${authored.lessons.length} lesson depth layers, found ${depth?.length ?? 0}`);
  }
  for (const [index, layer] of depth.entries()) {
    const complete =
      layer.story.trim() &&
      layer.tool.name.trim() &&
      within(layer.tool.steps.length, 3, 5) &&
      layer.pitfalls.length >= 2 &&
      layer.discussion.length >= 2;
    if (!complete) throw new Error(`${key}: lesson ${index + 1} depth layer is incomplete`);
  }
  return depth;
}

export const MODULE_CONTENT: Record<string, ModuleContent> = Object.fromEntries(
  Object.entries(byProgramme).flatMap(([programme, levels]) =>
    levels.flatMap((level) =>
      Object.entries(level).map(([code, authored]) => {
        const key = `${programme}/${code}`;
        return [key, { ...authored, core: coreFor(key, authored), depth: depthFor(key, authored) }];
      }),
    ),
  ),
);
