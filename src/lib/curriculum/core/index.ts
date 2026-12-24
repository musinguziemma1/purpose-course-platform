import type { LessonCore } from "../types";
import { ADULTS_CORE_1 } from "./adults-l1";
import { ADULTS_CORE_2 } from "./adults-l2";
import { ADULTS_CORE_3 } from "./adults-l3";
import { PEACE_CORE_1 } from "./peace-l1";
import { PEACE_CORE_2 } from "./peace-l2";
import { PEACE_CORE_3 } from "./peace-l3";
import { SCHOOLS_CORE_1 } from "./schools-l1";
import { SCHOOLS_CORE_2 } from "./schools-l2";
import { SCHOOLS_CORE_3 } from "./schools-l3";
import { YOULEAD_CORE_1 } from "./youlead-l1";
import { YOULEAD_CORE_2 } from "./youlead-l2";
import { YOULEAD_CORE_3 } from "./youlead-l3";

/*
 * The core teaching of every lesson, keyed "<programme slug>/<module code>", in
 * lesson order. Each lesson follows the direction its workbook topic sets: the
 * topic's description names its strands, and the lesson teaches each strand
 * under its own heading. YouLead! integration lessons take one section per
 * quality the module brings together, ending in the roundtable.
 */
const byProgramme: Record<string, Record<string, LessonCore[]>[]> = {
  "purpose-program-adults": [ADULTS_CORE_1, ADULTS_CORE_2, ADULTS_CORE_3],
  "purpose-program-schools": [SCHOOLS_CORE_1, SCHOOLS_CORE_2, SCHOOLS_CORE_3],
  youlead: [YOULEAD_CORE_1, YOULEAD_CORE_2, YOULEAD_CORE_3],
  "purpose-to-peace": [PEACE_CORE_1, PEACE_CORE_2, PEACE_CORE_3],
};

export const LESSON_CORE: Record<string, LessonCore[]> = Object.fromEntries(
  Object.entries(byProgramme).flatMap(([programme, levels]) =>
    levels.flatMap((level) => Object.entries(level).map(([code, lessons]) => [`${programme}/${code}`, lessons])),
  ),
);
