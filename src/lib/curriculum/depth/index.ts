import type { LessonDepth } from "../types";
import { ADULTS_DEPTH_1 } from "./adults-l1";
import { ADULTS_DEPTH_2 } from "./adults-l2";
import { ADULTS_DEPTH_3 } from "./adults-l3";
import { PEACE_DEPTH_1 } from "./peace-l1";
import { PEACE_DEPTH_2 } from "./peace-l2";
import { PEACE_DEPTH_3 } from "./peace-l3";
import { SCHOOLS_DEPTH_1 } from "./schools-l1";
import { SCHOOLS_DEPTH_2 } from "./schools-l2";
import { SCHOOLS_DEPTH_3 } from "./schools-l3";
import { YOULEAD_DEPTH_1 } from "./youlead-l1";
import { YOULEAD_DEPTH_2 } from "./youlead-l2";
import { YOULEAD_DEPTH_3 } from "./youlead-l3";

/*
 * One depth layer per lesson, keyed "<programme slug>/<module code>", in lesson
 * order. Each is written for its programme's direction:
 * - Adults: work, family and faith-informed calling; group dialogue and journaling.
 * - Schools: age-appropriate school and home life; class activity and peer circle.
 * - YouLead!: leadership in action; roundtable, mentor and accountability partner.
 * - Purpose-to-Peace: community peacebuilding; dialogue circle and do-no-harm practice.
 */
const byProgramme: Record<string, Record<string, LessonDepth[]>[]> = {
  "purpose-program-adults": [ADULTS_DEPTH_1, ADULTS_DEPTH_2, ADULTS_DEPTH_3],
  "purpose-program-schools": [SCHOOLS_DEPTH_1, SCHOOLS_DEPTH_2, SCHOOLS_DEPTH_3],
  youlead: [YOULEAD_DEPTH_1, YOULEAD_DEPTH_2, YOULEAD_DEPTH_3],
  "purpose-to-peace": [PEACE_DEPTH_1, PEACE_DEPTH_2, PEACE_DEPTH_3],
};

export const LESSON_DEPTH: Record<string, LessonDepth[]> = Object.fromEntries(
  Object.entries(byProgramme).flatMap(([programme, levels]) =>
    levels.flatMap((level) => Object.entries(level).map(([code, layers]) => [`${programme}/${code}`, layers])),
  ),
);
