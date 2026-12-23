"use server";

import { revalidatePath } from "next/cache";
import {
  createArticleComment,
  removeArticleComment,
  reportArticleComment,
  restoreArticleComment,
  type CommentState,
} from "@/db/article-comments";
import { getSessionUser } from "@/lib/auth";

const pathFor = (formData: FormData) => {
  const slug = String(formData.get("slug") ?? "");
  return /^[a-z0-9-]{1,220}$/.test(slug) ? `/blog/${slug}` : null;
};

export async function postArticleComment(_prev: CommentState, formData: FormData): Promise<CommentState> {
  const result = await createArticleComment(
    {
      articleId: String(formData.get("articleId") ?? ""),
      parentId: formData.get("parentId") ? Number(formData.get("parentId")) : null,
      body: String(formData.get("body") ?? ""),
    },
    await getSessionUser(),
  );
  const path = pathFor(formData);
  if (result.ok && path) revalidatePath(path);
  return { ok: result.ok, error: result.error, message: result.message };
}

export async function deleteArticleComment(_prev: CommentState, formData: FormData): Promise<CommentState> {
  const result = await removeArticleComment(Number(formData.get("commentId")), await getSessionUser());
  const path = pathFor(formData);
  if (result.ok && path) revalidatePath(path);
  return result;
}

export async function undoArticleCommentRemoval(_prev: CommentState, formData: FormData): Promise<CommentState> {
  const result = await restoreArticleComment(Number(formData.get("commentId")), await getSessionUser());
  const path = pathFor(formData);
  if (result.ok && path) revalidatePath(path);
  return result;
}

export async function flagArticleComment(_prev: CommentState, formData: FormData): Promise<CommentState> {
  const result = await reportArticleComment(
    { commentId: Number(formData.get("commentId")), reason: String(formData.get("reason") ?? ""), detail: String(formData.get("detail") ?? "") },
    await getSessionUser(),
  );
  if (result.ok) revalidatePath("/admin/programme");
  return result;
}
