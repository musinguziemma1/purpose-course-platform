import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import dotenv from "dotenv";
import pg from "pg";

let client, records, appPool, courseId, levelId;
const users = [], actors = {}, key = randomUUID(), assignmentIds = [], liveIds = [];

const SECRET = {
  privateReflection: `private-reflection-${key}`,
  otherMentorsNote: `other-mentors-private-note-${key}`,
  hiddenResult: `unshared-instrument-result-${key}`,
  otherLevelTask: `other-level-task-${key}`,
  someoneElsesTask: `someone-elses-task-${key}`,
};

before(async () => {
  const env = dotenv.parse(readFileSync(".env"));
  const url = new URL(env.DATABASE_URL);
  assert.ok(["127.0.0.1", "localhost"].includes(url.hostname) && url.port === "54329", "Learner record fixtures require local PostgreSQL.");
  process.env.DATABASE_URL = env.DATABASE_URL;
  records = await import("../src/db/learner-record.ts");
  appPool = (await import("../src/db/index.ts")).pool;
  client = new pg.Client({ connectionString: env.DATABASE_URL });
  await client.connect();
  const q = async (text, values) => (await client.query(text, values)).rows;

  for (const [name, role] of [["student", "student"], ["mentor", "mentor"], ["stranger", "mentor"], ["admin", "platform_admin"]]) {
    const email = `${key}-${name}@example.invalid`;
    const [{ id: userId }] = await q("insert into users(email,password_hash) values($1,'unused-test-hash') returning id", [email]);
    users.push(userId);
    const [{ permissions }] = await q("select permissions from roles where slug=$1", [role]);
    const [{ id: profileId }] = await q("insert into profiles(user_id,role_id,full_name,slug,phone) select $1,id,$2,$3,'+256 700 000 000' from roles where slug=$4 returning id", [userId, name, `${key}-${name}`, role]);
    actors[name] = { profileId, userId, email, fullName: name, roleSlug: role, permissions };
  }
  const { student, mentor, stranger } = actors;
  // A level of its own, so sample courses and assignments elsewhere cannot leak into the counts.
  [{ id: levelId }] = await q("insert into course_levels(slug,name,level_number,tagline,description) values($1,'Record fixture level',99,'Fixture','Fixture level') returning id", [`${key}-level`]);
  const level = levelId;
  const [{ id: otherLevel }] = await q("select id from course_levels where id<>$1 order by id limit 1", [levelId]);

  [{ id: courseId }] = await q("insert into courses(level_id,slug,title,status) values($1,$2,'Record fixture course','published') returning id", [level, key]);
  const [{ id: moduleId }] = await q("insert into course_modules(course_id,slug,title,sort_order) values($1,$2,'Record fixture module',1) returning id", [courseId, `${key}-m`]);
  const lessons = [];
  for (const index of [1, 2]) lessons.push((await q("insert into lessons(module_id,slug,title,sort_order,status) values($1,$2,$3,$4,'published') returning id", [moduleId, `${key}-l${index}`, `Lesson ${index}`, index]))[0].id);
  await q("insert into enrollments(profile_id,email,full_name,level_id,status) values($1,$2,'Fixture',$3,'enrolled')", [student.profileId, student.email, level]);
  await q("insert into lesson_progress(profile_id,lesson_id,status,completed_at) values($1,$2,'completed',now())", [student.profileId, lessons[0]]);
  await q("insert into learning_events(profile_id,event_type,course_id,lesson_id,metadata) values($1,'lesson_completed',$2,$3,'{}')", [student.profileId, courseId, lessons[0]]);
  await q("insert into mentor_assignments(mentor_id,student_id,status) values($1,$2,'active')", [mentor.profileId, student.profileId]);

  await q("insert into reflections(author_profile_id,prompt,body,visibility) values($1,'Who am I?',$2,'private'),($1,'What did I learn?','A reflection I chose to share.','mentor')", [student.profileId, SECRET.privateReflection]);
  await q("insert into mentoring_notes(student_id,mentor_id,body,visibility) values($1,$2,'A note every mentor can read.','shared'),($1,$2,'My own private reminder.','private'),($1,$3,$4,'private')", [student.profileId, mentor.profileId, stranger.profileId, SECRET.otherMentorsNote]);
  await q("insert into learner_flags(student_id,mentor_id,reason,severity,status) values($1,$2,'Missed two check-ins in a row.','urgent','open'),($1,$2,'Great contribution in class.','encouragement','open')", [student.profileId, mentor.profileId]);

  const [instrument] = await q("select id, version from instruments order by id limit 1");
  for (const [shared, summary] of [[true, "A result the learner shared."], [false, SECRET.hiddenResult]]) {
    const [{ id: sessionId }] = await q("insert into instrument_sessions(instrument_id,profile_id,instrument_version,consent_given,shared_with_mentor,status,completed_at) values($1,$2,$3,true,$4,'completed',now()) returning id", [instrument.id, student.profileId, instrument.version, shared]);
    await q("insert into instrument_results(session_id,instrument_id,profile_id,overall_score,band_label,summary) values($1,$2,$3,72,'Developing',$4)", [sessionId, instrument.id, student.profileId, summary]);
  }

  const addAssignment = async (title, levelId, assigneeId, due) =>
    (await q(`insert into assignments(title,brief,level_id,assignee_id,due_at) values($1,'Fixture brief',$2,$3,now() + $4::interval) returning id`, [title, levelId, assigneeId, due]))[0].id;
  const overdue = await addAssignment("Overdue essay", level, null, "-2 days");
  const reviewed = await addAssignment("Reviewed plan", level, student.profileId, "3 days");
  assignmentIds.push(overdue, reviewed, await addAssignment(SECRET.otherLevelTask, otherLevel, null, "-2 days"), await addAssignment(SECRET.someoneElsesTask, level, stranger.profileId, "-2 days"));
  await q("insert into assignment_submissions(assignment_id,profile_id,status,body,score,submitted_at,reviewed_at) values($1,$2,'reviewed','My plan.',90,now(),now())", [reviewed, student.profileId]);

  for (const [index, status] of ["present", "absent", "absent", "late"].entries()) {
    const [{ id }] = await q("insert into live_sessions(title,type,status,starts_at,duration_minutes) values($1,'class','ended',now() - $2::interval,60) returning id", [`Session ${index + 1}`, `${index + 1} days`]);
    liveIds.push(id);
    await q("insert into session_attendance(live_session_id,profile_id,status) values($1,$2,$3)", [id, student.profileId, status]);
  }
});

test("only overseers and the learner's own mentors can open the record", async () => {
  assert.equal(await records.getLearnerRecord(actors.student.profileId, actors.stranger), null, "An unassigned mentor sees nothing.");
  assert.equal(await records.getLearnerRecord(actors.student.profileId, null), null);
  assert.equal(await records.getLearnerRecord("not-a-uuid", actors.admin), null);
  assert.ok(await records.getLearnerRecord(actors.student.profileId, actors.mentor));
  assert.ok(await records.getLearnerRecord(actors.student.profileId, actors.admin));
});

test("each part of the record keeps the learner's privacy choices", async () => {
  const record = await records.getLearnerRecord(actors.student.profileId, actors.mentor);
  const text = JSON.stringify(record);
  for (const [name, secret] of Object.entries(SECRET)) assert.ok(!text.includes(secret), `${name} must not reach the mentor.`);
  assert.deepEqual([record.reflections.total, record.reflections.privateCount, record.reflections.shared.length], [2, 1, 1], "A private reflection is counted, never read.");
  assert.deepEqual(record.instruments.map((row) => row.summary), ["A result the learner shared."]);
  assert.deepEqual(record.notes.map((note) => note.body).sort(), ["A note every mentor can read.", "My own private reminder."]);
  assert.deepEqual([record.learner.email, record.learner.phone], [null, null], "Contact details are for overseers.");

  const adminView = await records.getLearnerRecord(actors.student.profileId, actors.admin);
  assert.equal(adminView.learner.email, actors.student.email);
  assert.equal(adminView.learner.phone, "+256 700 000 000");
  assert.deepEqual(adminView.notes.map((note) => note.body), ["A note every mentor can read."], "A mentor's private note stays theirs, even from admins.");
});

test("the analysis reads real progress, work, attendance and activity", async () => {
  const { analysis, recent } = await records.getLearnerRecord(actors.student.profileId, actors.mentor);
  assert.deepEqual(analysis.lessons, { total: 2, completed: 1, percent: 50 });
  assert.deepEqual(analysis.assignments.items.map((item) => [item.title, item.state]), [["Overdue essay", "overdue"], ["Reviewed plan", "reviewed"]], "Only the assignments the learner can see.");
  assert.equal(analysis.assignments.averageScore, 90);
  assert.equal(analysis.attendance.rate, 50);
  assert.deepEqual(analysis.signals.map((signal) => signal.key), ["flags-urgent", "overdue", "attendance"], "Encouragement is not a concern; the urgent flag leads.");
  assert.equal(analysis.activity.daysSinceActive, 0);
  assert.equal(analysis.activity.weeks.at(-1).actions, 4, "A completed lesson, two reflections and a submitted assignment.");
  assert.deepEqual(new Set(recent.map((row) => row.kind)), new Set(["lesson_completed", "reflection_written", "assignment_submitted"]));
  assert.ok(recent.every((row) => row.kind !== "reflection_written" || row.title === null), "Reflections appear without their prompt or text.");
});

after(async () => {
  if (client) {
    try {
      await client.query("delete from assignments where id=any($1::int[])", [assignmentIds]);
      await client.query("delete from live_sessions where id=any($1::int[])", [liveIds]);
      await client.query("delete from learning_events where profile_id in (select id from profiles where user_id=any($1::uuid[]))", [users]);
      await client.query("delete from enrollments where profile_id in (select id from profiles where user_id=any($1::uuid[]))", [users]);
      await client.query("delete from users where id=any($1::uuid[])", [users]);
      if (courseId) await client.query("delete from courses where id=$1", [courseId]);
      if (levelId) await client.query("delete from course_levels where id=$1", [levelId]);
    } finally {
      await client.end();
    }
  }
  if (appPool) await appPool.end();
});
