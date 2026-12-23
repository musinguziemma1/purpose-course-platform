import { and, asc, count, eq, gt } from "drizzle-orm";
import { db } from "@/db";
import { activityLogs, articleComments, articles, contentReports, profiles, roles } from "@/db/schema";
import { currentActor } from "@/db/actor";
import { whenSchemaReady } from "@/db/schema-readiness";
import type { SessionUser } from "@/lib/auth";
import { notify } from "@/lib/notifications";
import { can, normalizeRole } from "@/lib/rbac";

/**
 * Reader comments on published Journal articles (README section 8: comments, replies,
 * moderation, reporting). Members with community.post or community.moderate may comment;
 * replies are one level deep; authors delete their own comments; moderators remove and
 * restore any. Removed comments keep their place when they still have visible replies.
 */

export const COMMENT_MAX = 2000;
const RATE_WINDOW_MINUTES = 10;
const RATE_LIMIT = 6;
const PENDING_ERROR = "Comments are still being set up on this site. Please try again later.";
const STAFF_ROLES = new Set(["super_admin", "platform_admin", "program_manager", "editor", "author", "moderator", "instructor", "mentor"]);

export type CommentState = { ok?: boolean; error?: string; message?: string };
type Actor = { roleSlug: string; permissions?: string[] } | null | undefined;

export type ArticleComment = {
  id: number;
  parentId: number | null;
  authorId: string | null;
  authorName: string;
  authorRole: string | null;
  isStaff: boolean;
  isArticleAuthor: boolean;
  body: string;
  isRemoved: boolean;
  createdAt: Date;
  replies: ArticleComment[];
};

export function canComment(actor: Actor) {
  return can(actor, "community.post") || can(actor, "community.moderate");
}

export function canModerateComments(actor: Actor) {
  return can(actor, "community.moderate");
}

/** Keep line breaks, drop control characters, collapse runs of blank lines. */
export function cleanCommentBody(value: string) {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * Comments for one article as a two-level tree, or null while the migration is pending.
 * Removed comments are hidden (kept as a placeholder when they have replies) unless
 * `includeRemoved` is set for moderators, who see the text so they can restore it.
 */
export async function getArticleComments(
  articleId: string,
  { includeRemoved = false }: { includeRemoved?: boolean } = {},
): Promise<{ comments: ArticleComment[]; count: number } | null> {
  return whenSchemaReady(
    "Article comments",
    async () => {
      const rows = await db
        .select({
          id: articleComments.id,
          parentId: articleComments.parentId,
          authorId: articleComments.authorId,
          authorName: articleComments.authorName,
          body: articleComments.body,
          isRemoved: articleComments.isRemoved,
          createdAt: articleComments.createdAt,
          roleSlug: roles.slug,
          articleAuthorId: articles.authorId,
        })
        .from(articleComments)
        .innerJoin(articles, eq(articles.id, articleComments.articleId))
        .leftJoin(profiles, eq(profiles.id, articleComments.authorId))
        .leftJoin(roles, eq(roles.id, profiles.roleId))
        .where(eq(articleComments.articleId, articleId))
        .orderBy(asc(articleComments.createdAt), asc(articleComments.id));
      const byId = new Map<number, ArticleComment>();
      const top: ArticleComment[] = [];
      for (const row of rows) {
        const role = row.roleSlug ? normalizeRole(row.roleSlug) : null;
        const comment: ArticleComment = {
          id: row.id,
          parentId: row.parentId,
          authorId: row.authorId,
          authorName: row.authorName,
          authorRole: role,
          isStaff: Boolean(role && STAFF_ROLES.has(role)),
          isArticleAuthor: Boolean(row.authorId && row.authorId === row.articleAuthorId),
          body: row.isRemoved && !includeRemoved ? "" : row.body,
          isRemoved: row.isRemoved,
          createdAt: row.createdAt,
          replies: [],
        };
        byId.set(row.id, comment);
        if (row.parentId && byId.has(row.parentId)) byId.get(row.parentId)!.replies.push(comment);
        else if (!row.parentId) top.push(comment);
      }
      const live = (comment: ArticleComment) => !comment.isRemoved;
      const total = top.reduce((sum, comment) => sum + (live(comment) ? 1 : 0) + comment.replies.filter(live).length, 0);
      if (includeRemoved) return { comments: top, count: total };
      for (const comment of top) comment.replies = comment.replies.filter(live);
      return { comments: top.filter((comment) => live(comment) || comment.replies.length > 0), count: total };
    },
    null,
  );
}

/** Post a comment, or a reply when parentId is given. */
export async function createArticleComment(
  input: { articleId: string; parentId?: number | null; body: string },
  viewer: SessionUser | null,
): Promise<CommentState & { commentId?: number }> {
  const body = cleanCommentBody(input.body ?? "");
  const parentId = input.parentId ? Number(input.parentId) : null;
  if (!viewer) return { error: "Sign in to join the conversation." };
  if (body.length < 2) return { error: "Write your comment first." };
  if (body.length > COMMENT_MAX) return { error: `Keep comments under ${COMMENT_MAX.toLocaleString("en-GB")} characters.` };
  if (parentId !== null && (!Number.isInteger(parentId) || parentId < 1)) return { error: "That comment is no longer available." };

  const result = await whenSchemaReady<(CommentState & { commentId?: number; notifyIds?: string[]; title?: string; slug?: string; isReply?: boolean }) | null>(
    "Article comments",
    () =>
      db.transaction(async (tx) => {
        const actor = await currentActor(tx, viewer);
        if (!actor) return { error: "Sign in to join the conversation." };
        if (!canComment(actor)) return { error: "Your account can read comments but not post them." };
        const [article] = await tx
          .select({ id: articles.id, title: articles.title, slug: articles.slug, status: articles.status, authorId: articles.authorId })
          .from(articles)
          .where(eq(articles.id, input.articleId))
          .limit(1);
        if (!article || article.status !== "published") return { error: "Comments are closed for this article." };

        let parentAuthorId: string | null = null;
        if (parentId !== null) {
          const [parent] = await tx
            .select({ id: articleComments.id, articleId: articleComments.articleId, parentId: articleComments.parentId, isRemoved: articleComments.isRemoved, authorId: articleComments.authorId })
            .from(articleComments)
            .where(eq(articleComments.id, parentId))
            .limit(1);
          if (!parent || parent.articleId !== article.id || parent.isRemoved || parent.parentId !== null) return { error: "That comment is no longer available to reply to." };
          parentAuthorId = parent.authorId;
        }

        const since = new Date(Date.now() - RATE_WINDOW_MINUTES * 60_000);
        const [recent] = await tx
          .select({ value: count() })
          .from(articleComments)
          .where(and(eq(articleComments.authorId, actor.profileId), gt(articleComments.createdAt, since)));
        if (Number(recent?.value ?? 0) >= RATE_LIMIT) return { error: "You are commenting quickly. Please wait a few minutes and try again." };
        const [duplicate] = await tx
          .select({ id: articleComments.id })
          .from(articleComments)
          .where(and(eq(articleComments.authorId, actor.profileId), eq(articleComments.articleId, article.id), eq(articleComments.body, body), gt(articleComments.createdAt, since)))
          .limit(1);
        if (duplicate) return { error: "You have already posted that comment." };

        const [created] = await tx
          .insert(articleComments)
          .values({ articleId: article.id, parentId, authorId: actor.profileId, authorName: actor.fullName, body })
          .returning({ id: articleComments.id });
        await tx.insert(activityLogs).values({
          actorId: actor.profileId,
          action: parentId ? "journal.comment_reply" : "journal.comment",
          entityType: "article",
          entityId: article.id,
          description: `${parentId ? "Replied to a comment on" : "Commented on"} “${article.title}”.`,
        });
        const notifyIds = parentId ? [parentAuthorId] : [article.authorId];
        return {
          ok: true,
          message: parentId ? "Reply posted." : "Comment posted. Thank you for joining the conversation.",
          commentId: created.id,
          notifyIds: notifyIds.filter((id): id is string => Boolean(id) && id !== actor.profileId),
          title: article.title,
          slug: article.slug,
          isReply: Boolean(parentId),
        };
      }),
    null,
  );
  if (!result) return { error: PENDING_ERROR };
  const { notifyIds, title, slug, isReply, ...state } = result;
  if (state.ok && notifyIds?.length) {
    await notify({
      recipientIds: notifyIds,
      templateKey: isReply ? "journal.reply" : "journal.comment",
      vars: { author: viewer.fullName, title: title ?? "an article", href: `/blog/${slug}#comment-${state.commentId}` },
      type: "community",
      dedupeKey: `journal-comment:${state.commentId}`,
    }).catch(() => undefined);
  }
  return state;
}

/** Authors remove their own comments; moderators remove anyone's. */
export async function removeArticleComment(commentId: number, viewer: SessionUser | null): Promise<CommentState> {
  if (!viewer || !Number.isInteger(commentId) || commentId < 1) return { error: "That comment is no longer available." };
  const result = await whenSchemaReady<CommentState | null>(
    "Article comments",
    () =>
      db.transaction(async (tx) => {
        const actor = await currentActor(tx, viewer);
        if (!actor) return { error: "Sign in again to manage comments." };
        const [comment] = await tx.select().from(articleComments).where(eq(articleComments.id, commentId)).for("update").limit(1);
        if (!comment || comment.isRemoved) return { error: "That comment is no longer available." };
        const own = comment.authorId === actor.profileId;
        if (!own && !canModerateComments(actor)) return { error: "You can only delete your own comments." };
        await tx.update(articleComments).set({ isRemoved: true, removedBy: actor.profileId, updatedAt: new Date() }).where(eq(articleComments.id, commentId));
        await tx.insert(activityLogs).values({
          actorId: actor.profileId,
          action: own ? "journal.comment_deleted" : "journal.comment_removed",
          entityType: "article",
          entityId: comment.articleId,
          description: own ? "Deleted their own comment." : `Removed a comment by ${comment.authorName}.`,
        });
        return { ok: true, message: own ? "Your comment was deleted." : "Comment removed." };
      }),
    null,
  );
  return result ?? { error: PENDING_ERROR };
}

/** Moderators can bring back a removed comment. */
export async function restoreArticleComment(commentId: number, viewer: SessionUser | null): Promise<CommentState> {
  if (!viewer || !Number.isInteger(commentId) || commentId < 1) return { error: "That comment is no longer available." };
  const result = await whenSchemaReady<CommentState | null>(
    "Article comments",
    () =>
      db.transaction(async (tx) => {
        const actor = await currentActor(tx, viewer);
        if (!actor || !canModerateComments(actor)) return { error: "Only moderators can restore comments." };
        const [comment] = await tx.select().from(articleComments).where(eq(articleComments.id, commentId)).for("update").limit(1);
        if (!comment || !comment.isRemoved) return { error: "That comment is not removed." };
        await tx.update(articleComments).set({ isRemoved: false, removedBy: null, updatedAt: new Date() }).where(eq(articleComments.id, commentId));
        await tx.insert(activityLogs).values({ actorId: actor.profileId, action: "journal.comment_restored", entityType: "article", entityId: comment.articleId, description: `Restored a comment by ${comment.authorName}.` });
        return { ok: true, message: "Comment restored." };
      }),
    null,
  );
  return result ?? { error: PENDING_ERROR };
}

export const REPORT_REASONS = ["Spam or advertising", "Harassment or hate", "Off-topic", "Personal information", "Something else"] as const;

/** Signed-in readers flag a comment for the moderation queue (one open report per reader and comment). */
export async function reportArticleComment(input: { commentId: number; reason: string; detail?: string }, viewer: SessionUser | null): Promise<CommentState> {
  const commentId = Number(input.commentId);
  const reason = String(input.reason ?? "");
  const detail = String(input.detail ?? "").trim().slice(0, 500);
  if (!viewer) return { error: "Sign in to report a comment." };
  if (!(REPORT_REASONS as readonly string[]).includes(reason)) return { error: "Choose a reason for the report." };
  const result = await whenSchemaReady<CommentState | null>(
    "Article comments",
    async () => {
      const [comment] = await db
        .select({ id: articleComments.id, isRemoved: articleComments.isRemoved, slug: articles.slug })
        .from(articleComments)
        .innerJoin(articles, eq(articles.id, articleComments.articleId))
        .where(eq(articleComments.id, commentId))
        .limit(1);
      if (!comment || comment.isRemoved) return { error: "That comment is no longer available." };
      const [open] = await db
        .select({ id: contentReports.id })
        .from(contentReports)
        .where(and(eq(contentReports.targetType, "article_comment"), eq(contentReports.targetId, commentId), eq(contentReports.reporterId, viewer.profileId), eq(contentReports.status, "open")))
        .limit(1);
      if (open) return { ok: true, message: "You have already reported this comment. The moderation team will review it." };
      const link = `/blog/${comment.slug}#comment-${commentId}`;
      await db.insert(contentReports).values({
        targetType: "article_comment",
        targetId: commentId,
        reporterId: viewer.profileId,
        reason,
        detail: [detail, link].filter(Boolean).join(" · "),
      });
      return { ok: true, message: "Thank you. The moderation team will review this comment." };
    },
    null,
  );
  return result ?? { error: PENDING_ERROR };
}

