import { sql } from "drizzle-orm";
import { db } from "@/db";

/** What each table is for, shown on System health. Tables missing from this list still appear there, without a description. */
export const TABLE_GROUPS: { name: string; tables: { table: string; purpose: string }[] }[] = [
  {
    name: "Identity",
    tables: [
      { table: "users", purpose: "Authentication credentials (scrypt hashes)" },
      { table: "profiles", purpose: "Public identity, role and organisation" },
      { table: "roles", purpose: "Programme roles with levels" },
      { table: "permissions", purpose: "Permission catalogue by module" },
      { table: "role_permissions", purpose: "Role → permission join" },
      { table: "organizations", purpose: "Multi-tenant organisation records" },
      { table: "org_memberships", purpose: "Person ↔ organisation scoped role" },
    ],
  },
  {
    name: "Content",
    tables: [
      { table: "articles", purpose: "Journal content with editorial workflow" },
      { table: "pages", purpose: "Website pages" },
      { table: "media_assets", purpose: "Images and files" },
      { table: "resources", purpose: "Downloadable learning materials" },
      { table: "categories", purpose: "Five purpose principles as taxonomies" },
      { table: "tags", purpose: "Article classification" },
    ],
  },
  {
    name: "Learning",
    tables: [
      { table: "course_levels", purpose: "Foundation → Intermediate → Advanced" },
      { table: "courses", purpose: "Structured course container" },
      { table: "course_sessions", purpose: "The 15 programme sessions" },
      { table: "course_modules", purpose: "Modules in progression order" },
      { table: "lessons", purpose: "Video, audio, illustration, download, practice" },
      { table: "learning_activities", purpose: "Practice tasks attached to lessons" },
      { table: "live_sessions", purpose: "Classes, group work, discussions" },
    ],
  },
  {
    name: "Learners",
    tables: [
      { table: "enrollments", purpose: "Learner ↔ level with cohort" },
      { table: "learning_progress", purpose: "Session completion" },
      { table: "lesson_progress", purpose: "Lesson-level progression state" },
      { table: "learner_goals", purpose: "Development goals with mentor review" },
      { table: "reflections", purpose: "Journal entries with visibility" },
      { table: "achievements", purpose: "Achievement catalogue" },
      { table: "learner_achievements", purpose: "Awarded achievements" },
      { table: "certificates", purpose: "Verified completion credentials" },
    ],
  },
  {
    name: "Assessments",
    tables: [
      { table: "assessments", purpose: "Session quizzes and level exams" },
      { table: "assessment_questions", purpose: "Five-choice items" },
      { table: "assessment_attempts", purpose: "Auto-graded submissions" },
      { table: "assessment_answers", purpose: "Per-item responses" },
      { table: "instruments", purpose: "Eight proprietary instruments" },
      { table: "instrument_dimensions", purpose: "Construct domains" },
      { table: "instrument_items", purpose: "Reverse-scored, weighted items" },
      { table: "instrument_sessions", purpose: "Consent + version per attempt" },
      { table: "instrument_responses", purpose: "Raw and scored values" },
      { table: "instrument_results", purpose: "Band + trace + recommendations" },
      { table: "scoring_rules", purpose: "Versioned scoring expressions" },
    ],
  },
  {
    name: "Mentorship",
    tables: [
      { table: "mentor_assignments", purpose: "Mentor ↔ learner caseload" },
      { table: "coaching_sessions", purpose: "Scheduled clarity sessions" },
      { table: "mentoring_notes", purpose: "Session notes shared with learner" },
      { table: "learner_flags", purpose: "Follow-up flags and resolution" },
      { table: "assignment_submissions", purpose: "Work submitted for feedback" },
      { table: "group_submissions", purpose: "Collaborative deliverables scored" },
    ],
  },
  {
    name: "Community",
    tables: [
      { table: "communities", purpose: "Purpose communities by category" },
      { table: "community_members", purpose: "Membership and facilitator role" },
      { table: "discussion_threads", purpose: "Discussions and questions" },
      { table: "discussion_posts", purpose: "Replies" },
      { table: "discussion_comments", purpose: "Nested comments" },
      { table: "reactions", purpose: "Reactions on threads and posts" },
      { table: "content_reports", purpose: "Moderation queue" },
    ],
  },
  {
    name: "Communication",
    tables: [
      { table: "notifications", purpose: "In-app notification rows" },
      { table: "notification_preferences", purpose: "Per-category channel settings" },
      { table: "notification_outbox", purpose: "Email / push queue" },
      { table: "email_events", purpose: "Queued, sent, opened lifecycle" },
      { table: "messages", purpose: "Direct mentor ↔ learner messages" },
    ],
  },
  {
    name: "Analytics",
    tables: [
      { table: "events", purpose: "Platform event stream" },
      { table: "learning_events", purpose: "Learning activity stream" },
      { table: "engagement", purpose: "Daily engagement snapshots" },
      { table: "reports", purpose: "Defined M&E report catalogue" },
    ],
  },
  {
    name: "Audit",
    tables: [
      { table: "activity_logs", purpose: "Editorial and platform actions" },
      { table: "security_events", purpose: "Auth, role and export events" },
      { table: "data_changes", purpose: "Before/after record changes" },
    ],
  },
];

/** The described tables, which of them this database lacks, and any it has beyond the list. Names only, never row data. */
export async function getTableCatalogue() {
  // The public schema only: Supabase keeps its own auth.users and realtime.messages alongside.
  const result = await db.execute<{ name: string }>(sql`select tablename as name from pg_tables where schemaname = 'public' order by tablename`);
  const present = new Set(result.rows.map((row) => row.name));
  const described = new Set(TABLE_GROUPS.flatMap((group) => group.tables.map((entry) => entry.table)));
  return {
    total: present.size,
    groups: TABLE_GROUPS.map((group) => ({ name: group.name, tables: group.tables.map((entry) => ({ ...entry, present: present.has(entry.table) })) })),
    missing: [...described].filter((table) => !present.has(table)),
    others: [...present].filter((table) => !described.has(table)),
  };
}
