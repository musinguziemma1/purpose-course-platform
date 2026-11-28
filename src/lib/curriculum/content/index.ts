import type { ModuleContent } from "../types";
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
 */
const byProgramme: Record<string, Record<string, ModuleContent>[]> = {
  "purpose-program-adults": [ADULTS_LEVEL_1, ADULTS_LEVEL_2, ADULTS_LEVEL_3],
  "purpose-program-schools": [SCHOOLS_LEVEL_1, SCHOOLS_LEVEL_2, SCHOOLS_LEVEL_3],
  youlead: [YOULEAD_LEVEL_1, YOULEAD_LEVEL_2, YOULEAD_LEVEL_3],
  "purpose-to-peace": [PEACE_LEVEL_1, PEACE_LEVEL_2, PEACE_LEVEL_3],
};

export const MODULE_CONTENT: Record<string, ModuleContent> = Object.fromEntries(
  Object.entries(byProgramme).flatMap(([programme, levels]) =>
    levels.flatMap((level) => Object.entries(level).map(([code, content]) => [`${programme}/${code}`, content])),
  ),
);
