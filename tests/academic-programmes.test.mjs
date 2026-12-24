import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ACADEMIC_PROGRAMMES,
  LESSONS_PER_MODULE,
  QUIZ_ITEMS_PER_MODULE,
  RENAMED_SLUGS,
  academicModuleKey,
  academicSessionDesign,
} from "../src/lib/academic-programmes.ts";
import { CHECK_HEADING, capstoneBrief, lessonArea, lessonBody, moduleAssignmentBrief } from "../src/lib/curriculum/compose.ts";

/** Each programme names its group session after its own delivery format. */
const GROUP_SESSION = {
  "purpose-program-adults": "For your group dialogue",
  "purpose-program-schools": "Peer circle",
  youlead: "Roundtable",
  "purpose-to-peace": "Dialogue circle",
};

const allModules = () =>
  ACADEMIC_PROGRAMMES.flatMap((programme) =>
    programme.levels.flatMap((level) => level.modules.map((curriculumModule) => ({ programme, level, curriculumModule }))),
  );

test("the academic catalogue contains every workbook programme, level and module", () => {
  const levels = ACADEMIC_PROGRAMMES.flatMap((programme) => programme.levels);

  assert.deepEqual(
    ACADEMIC_PROGRAMMES.map((programme) => programme.name),
    ["Purpose Program for Adults", "Purpose Program for Schools", "YouLead!", "Purpose-to-Peace"],
  );
  assert.equal(levels.length, 12);
  assert.equal(allModules().length, 51);
  assert.deepEqual(ACADEMIC_PROGRAMMES.map((programme) => programme.levels.length), [3, 3, 3, 3]);
  assert.deepEqual(
    ACADEMIC_PROGRAMMES.map((programme) => programme.levels.map((level) => level.modules.length)),
    [[5, 5, 5], [5, 5, 5], [4, 4, 4], [3, 3, 3]],
  );
});

test("the schools programme replaces the former students programme", () => {
  const schools = ACADEMIC_PROGRAMMES.find((programme) => programme.slug === "purpose-program-schools");
  assert.ok(schools);
  assert.equal(schools.name, "Purpose Program for Schools");
  assert.ok(!ACADEMIC_PROGRAMMES.some((programme) => /students/i.test(`${programme.slug} ${programme.name}`)));
  assert.ok(schools.levels.every((level) => level.digitalLevelSlug.startsWith("schools-") && level.courseSlug.startsWith("schools-")));
  assert.ok(schools.levels.flatMap((level) => level.modules).every((curriculumModule) => /^PURP \d{3}$/.test(curriculumModule.code)));

  const renamedTo = new Set([
    ...RENAMED_SLUGS.programmes,
    ...RENAMED_SLUGS.courseLevels,
    ...RENAMED_SLUGS.courses,
  ].map(([, to]) => to));
  assert.ok(renamedTo.has("purpose-program-schools"));
  for (const level of schools.levels) {
    assert.ok(renamedTo.has(level.digitalLevelSlug), `${level.digitalLevelSlug} has a rename from its students slug`);
    assert.ok(renamedTo.has(level.courseSlug), `${level.courseSlug} has a rename from its students slug`);
  }
});

test("every module carries its full workbook text", () => {
  for (const { programme, curriculumModule } of allModules()) {
    const label = `${programme.slug} ${curriculumModule.code}`;
    assert.ok(curriculumModule.introduction.length >= 200, `${label} introduction`);
    assert.ok(curriculumModule.objectives.length >= 4, `${label} objectives`);
    assert.ok(curriculumModule.keyAreas.length >= 4, `${label} key areas`);
    assert.ok(curriculumModule.keyAreas.every((area) => area.title && area.description.length >= 20), `${label} key area text`);
    assert.equal(curriculumModule.assessmentQuestions.length, 5, `${label} assessment questions`);
    assert.equal(curriculumModule.reflections.length, 2, `${label} reflections`);
    assert.ok(curriculumModule.nextModule.length >= 40, `${label} bridge`);
    assert.ok(!/CAPSTONE/.test(curriculumModule.nextModule), `${label} bridge stops before the capstone pages`);
  }
});

test("every module teaches five complete lessons", () => {
  let lessonCount = 0;
  for (const { programme, curriculumModule } of allModules()) {
    const label = `${programme.slug} ${curriculumModule.code}`;
    assert.equal(curriculumModule.content.lessons.length, LESSONS_PER_MODULE, label);
    for (const [index, taught] of curriculumModule.content.lessons.entries()) {
      lessonCount += 1;
      assert.equal(taught.inPractice.length, 3, `${label} lesson ${index + 1} practice examples`);
      assert.ok(taught.practice.length >= 80, `${label} lesson ${index + 1} exercise`);

      const core = curriculumModule.content.core[index];
      assert.ok(core.objectives.length >= 2 && core.objectives.length <= 4, `${label} lesson ${index + 1} objectives`);
      assert.ok(core.hook.length >= 120, `${label} lesson ${index + 1} hook`);
      assert.ok(core.sections.length >= 2 && core.sections.length <= 6, `${label} lesson ${index + 1} sections`);
      assert.ok(core.sections.every((section) => section.heading.trim() && section.body.length >= 250), `${label} lesson ${index + 1} section depth`);
      assert.equal(new Set(core.sections.map((section) => section.heading)).size, core.sections.length, `${label} lesson ${index + 1} distinct sections`);
      assert.ok(core.check.length >= 2 && core.check.length <= 4 && core.check.every((question) => /[?.]"?$/.test(question.trim())), `${label} lesson ${index + 1} checks`);
      assert.ok(core.insight.length >= 20, `${label} lesson ${index + 1} insight`);

      const layer = curriculumModule.content.depth[index];
      assert.ok(layer.story.length >= 300 && layer.story.trim().endsWith("?"), `${label} lesson ${index + 1} story ends on a question`);
      assert.ok(layer.tool.steps.length >= 3 && layer.tool.steps.length <= 5, `${label} lesson ${index + 1} tool steps`);
      assert.ok(layer.pitfalls.length >= 2, `${label} lesson ${index + 1} pitfalls`);
      assert.ok(layer.discussion.length >= 2, `${label} lesson ${index + 1} group questions`);

      const area = lessonArea(curriculumModule, index);
      const body = lessonBody(programme.slug, curriculumModule, index);
      assert.ok(body.includes(`## ${area.title}`), `${label} lesson ${index + 1} is titled by its learning area`);
      assert.ok(!body.includes("undefined"), `${label} lesson ${index + 1} renders cleanly`);
      assert.ok(core.sections.every((section) => body.includes(`### ${section.heading}\n\n${section.body}`)), `${label} lesson ${index + 1} teaches each strand under its heading`);
      assert.ok(body.includes(`### ${CHECK_HEADING}`) && core.check.every((question) => body.includes(question)), `${label} lesson ${index + 1} checks understanding`);
      assert.ok(core.objectives.every((objective) => body.includes(`- ${objective}`)), `${label} lesson ${index + 1} states its objectives`);
      assert.ok(body.includes(layer.story) && body.includes(`: ${layer.tool.name}`), `${label} lesson ${index + 1} renders its depth layer`);
      assert.ok(body.includes(`### ${GROUP_SESSION[programme.slug]}`), `${label} lesson ${index + 1} uses its programme's group session`);
      if (index === 0) assert.ok(body.includes(curriculumModule.introduction), `${label} opens with the module introduction`);
      if (index === LESSONS_PER_MODULE - 1) {
        assert.ok(curriculumModule.reflections.every((reflection) => body.includes(reflection)), `${label} closes with reflections`);
        assert.ok(body.includes(curriculumModule.nextModule), `${label} closes with the bridge`);
      }
    }
  }
  assert.equal(lessonCount, 255);
});

test("quizzes and examinations are complete, well-formed and balanced", () => {
  const positions = [0, 0, 0, 0];
  for (const { programme, level, curriculumModule } of allModules()) {
    const label = `${programme.slug} ${curriculumModule.code}`;
    const { quiz, exam } = curriculumModule.content;
    assert.equal(quiz.length, QUIZ_ITEMS_PER_MODULE, `${label} quiz`);
    assert.equal(exam.length, level.modules.length === 5 ? 4 : 5, `${label} exam share`);
    for (const item of [...quiz, ...exam]) {
      positions[item.correctIndex] += 1;
      assert.ok(item.prompt.length >= 12 && /[?:]$/.test(item.prompt), `${label}: ${item.prompt}`);
      assert.equal(item.options.length, 4, `${label}: ${item.prompt}`);
      assert.equal(new Set(item.options).size, 4, `${label} options are distinct: ${item.prompt}`);
      assert.ok(item.options.every((option) => option.trim().length > 0), `${label} options are filled: ${item.prompt}`);
      assert.ok(item.explanation.length >= 30, `${label} explanation: ${item.prompt}`);
    }
  }
  const total = positions.reduce((sum, count) => sum + count, 0);
  assert.equal(total, 255 + 225);
  assert.ok(positions.every((count) => count / total >= 0.18 && count / total <= 0.32), `answer positions ${positions}`);

  for (const programme of ACADEMIC_PROGRAMMES) {
    for (const level of programme.levels) {
      const examItems = level.modules.reduce((sum, curriculumModule) => sum + curriculumModule.content.exam.length, 0);
      assert.equal(examItems, programme.slug === "purpose-to-peace" ? 15 : 20, `${programme.slug} ${level.slug} exam`);
    }
  }
});

test("every module has a session design and a written assessment", () => {
  for (const programme of ACADEMIC_PROGRAMMES) {
    for (const level of programme.levels) {
      for (const [moduleIndex, curriculumModule] of level.modules.entries()) {
        const session = academicSessionDesign(programme, curriculumModule, moduleIndex, level.modules.length);
        assert.equal(session.durationMinutes, 90);
        assert.ok(session.format.startsWith(programme.sessionFormat));
        assert.equal(session.summary, curriculumModule.introduction);
        assert.deepEqual(session.focusQuestions, curriculumModule.assessmentQuestions);

        const brief = moduleAssignmentBrief(curriculumModule);
        assert.ok(curriculumModule.assessmentQuestions.every((question) => brief.includes(question)));
      }
      if (level.capstone) {
        assert.ok(level.capstone.prompts.length >= 3);
        assert.ok(capstoneBrief(level.capstone).includes(level.capstone.introduction));
      }
    }
  }
});

test("curriculum identifiers are unique and unambiguous", () => {
  const programmeSlugs = new Set();
  const digitalLevelSlugs = new Set();
  const courseSlugs = new Set();
  const moduleKeys = new Set();

  for (const programme of ACADEMIC_PROGRAMMES) {
    assert.ok(!programmeSlugs.has(programme.slug));
    programmeSlugs.add(programme.slug);
    for (const level of programme.levels) {
      assert.ok(!digitalLevelSlugs.has(level.digitalLevelSlug));
      assert.ok(!courseSlugs.has(level.courseSlug));
      digitalLevelSlugs.add(level.digitalLevelSlug);
      courseSlugs.add(level.courseSlug);
      assert.ok(level.introduction.length >= 80);
      assert.equal(level.outcomes.length, level.modules.length);
      const codes = new Set();
      for (const curriculumModule of level.modules) {
        assert.ok(!codes.has(curriculumModule.code));
        codes.add(curriculumModule.code);
        const key = academicModuleKey(programme.slug, level.slug, curriculumModule.code);
        assert.ok(!moduleKeys.has(key));
        moduleKeys.add(key);
      }
    }
  }
});
