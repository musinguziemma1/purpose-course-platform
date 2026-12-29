import assert from "node:assert/strict";
import { test } from "node:test";
import { canAccessAdminPath, canAssignRole } from "../src/lib/admin-access.ts";
import { activeNavHref, adminNavigation } from "../src/lib/navigation.ts";
import { can } from "../src/lib/rbac.ts";

const actor = (roleSlug) => ({ roleSlug, permissions: [] });

test("authors can reach their writing workspace but not audience, settings, reviews or learner records", () => {
  assert.equal(canAccessAdminPath(actor("author"), "/admin/articles/new"), true);
  for (const path of ["/admin", "/admin/students", "/admin/academy", "/admin/reviews", "/admin/settings", "/admin/activity", "/admin/people"]) assert.equal(canAccessAdminPath(actor("author"), path), false, path);
});

test("role seniority does not grant unrelated publishing or newsletter privileges", () => {
  assert.equal(canAccessAdminPath(actor("program_manager"), "/admin/academy"), true);
  assert.equal(can(actor("program_manager"), "content.publish"), false);
  assert.equal(canAccessAdminPath(actor("program_manager"), "/admin/reviews"), false);
  assert.equal(canAccessAdminPath(actor("program_manager"), "/admin/students"), false);
  assert.equal(canAccessAdminPath(actor("editor"), "/admin/reviews"), true);
  assert.equal(canAccessAdminPath(actor("editor"), "/admin/students"), true);
  assert.equal(canAccessAdminPath(actor("editor"), "/admin/activity"), false);
});

test("students and unauthenticated users cannot access administrative routes", () => {
  for (const user of [null, actor("student"), actor("mentor"), actor("guest")]) {
    for (const path of ["/admin", "/admin/articles/123", "/admin/academy", "/admin/people"]) assert.equal(canAccessAdminPath(user, path), false);
  }
  assert.equal(canAccessAdminPath(actor("super_admin"), "/admin/unknown"), false);
});

test("instructors can author academy content without gaining editorial or people management privileges", () => {
  assert.equal(canAccessAdminPath(actor("instructor"), "/admin/academy"), true);
  assert.equal(canAccessAdminPath(actor("instructor"), "/admin/academy/assessments/1"), true);
  assert.equal(canAccessAdminPath(actor("instructor"), "/admin/articles/new"), false);
  assert.equal(canAccessAdminPath(actor("instructor"), "/admin/people"), false);
});

test("platform administrators cannot grant or modify Super Admin ownership", () => {
  assert.equal(canAssignRole(actor("platform_admin"), "student", "super_admin"), false);
  assert.equal(canAssignRole(actor("platform_admin"), "super_admin", "student"), false);
  assert.equal(canAssignRole(actor("platform_admin"), "student", "mentor"), true);
  assert.equal(canAssignRole(actor("super_admin"), "student", "super_admin"), true);
  assert.equal(canAssignRole(actor("author"), "student", "mentor"), false);
});

test("the System menu gives each page one job and lists nothing twice", () => {
  const sections = adminNavigation(actor("platform_admin"));
  const system = sections.find((section) => section.label === "System");
  assert.deepEqual(system.items.map((item) => [item.href, item.label]), [
    ["/admin/people", "People & access"],
    ["/admin/settings", "Website settings"],
    ["/admin/operations", "System health"],
    ["/admin/activity", "Activity log"],
  ]);
  const links = sections.flatMap((section) => section.items.map((item) => item.href));
  assert.equal(new Set(links).size, links.length);
  assert.equal(adminNavigation(actor("editor")).some((section) => section.label === "System"), false);
});

test("a learner record highlights People, or Enrolments for staff who cannot open People", () => {
  const admin = adminNavigation(actor("super_admin"));
  assert.equal(activeNavHref(admin, "/admin/learners/3f2a"), "/admin/people");
  assert.equal(activeNavHref(admin, "/admin/people"), "/admin/people");
  assert.equal(activeNavHref(admin, "/admin/enrollments"), "/admin/enrollments");
  assert.equal(activeNavHref(admin, "/admin/learnersx"), null);

  const manager = adminNavigation(actor("program_manager"));
  assert.equal(canAccessAdminPath(actor("program_manager"), "/admin/people"), false);
  assert.equal(activeNavHref(manager, "/admin/learners/3f2a"), "/admin/enrollments");
});
