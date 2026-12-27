import { ROLE_DEFINITIONS } from "@/lib/rbac";

export type RoleSlug =
  | "super_admin"
  | "platform_admin"
  | "program_manager"
  | "editor"
  | "instructor"
  | "mentor"
  | "moderator"
  | "author"
  | "student"
  | "guest";

export const ROLE_CATALOG = ROLE_DEFINITIONS.map((role) => ({
  slug: role.slug as RoleSlug,
  name: role.name,
  level: role.level,
  workspace: role.workspace,
  workspaceLabel:
    role.slug === "student" || role.slug === "guest"
      ? "My learning"
      : role.slug === "mentor" || role.slug === "instructor"
        ? "Mentor desk"
        : role.slug === "author"
          ? "Writing desk"
          : "Admin console",
  blurb: role.blurb,
  permissions: [...role.permissions],
}));

export const ROLE_LEVEL: Record<string, number> = Object.fromEntries(ROLE_CATALOG.map((role) => [role.slug, role.level]));

export function homePathForRole(roleSlug: string | null | undefined) {
  switch (roleSlug) {
    case "author":
    case "editor":
      return "/admin/articles";
    case "moderator":
      return "/admin/community";
    case "program_manager":
      return "/admin/academy";
    case "student":
      return "/learn";
    case "guest":
      return "/";
    case "mentor":
    case "instructor":
      return "/mentor";
    default:
      return "/admin";
  }
}

export function workspaceLabelForRole(roleSlug: string | null | undefined) {
  if (roleSlug === "student" || roleSlug === "guest") return "My learning";
  if (roleSlug === "mentor" || roleSlug === "instructor") return "Mentor desk";
  if (roleSlug === "author") return "Writing desk";
  if (roleSlug === "moderator") return "Community desk";
  if (roleSlug === "super_admin" || roleSlug === "platform_admin") return "Admin console";
  return "Programme desk";
}
