"use client";

import { useActionState, useId, useState } from "react";
import { Flag, Loader2, MessageSquareReply, RotateCcw, Trash2 } from "lucide-react";
import { deleteArticleComment, flagArticleComment, postArticleComment, undoArticleCommentRemoval } from "@/app/actions/article-comments";
import { cn } from "@/lib/utils";

type State = { ok?: boolean; error?: string; message?: string };
const MAX = 2000;
const REPORT_REASONS = ["Spam or advertising", "Harassment or hate", "Off-topic", "Personal information", "Something else"];

const smallButton =
  "inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-stone-600 transition-colors hover:bg-navy/5 hover:text-navy disabled:opacity-60";

function Feedback({ state }: { state: State }) {
  if (state.error) return <p role="alert" className="mt-2 text-[13px] font-medium text-rose-700">{state.error}</p>;
  if (state.message) return <p role="status" className="mt-2 text-[13px] font-medium text-source">{state.message}</p>;
  return null;
}

/**
 * New comment, or a reply when parentId is set. The text is controlled so a rejected post
 * (rate limit, validation) keeps what the reader wrote; it clears only after a successful post.
 */
export function CommentForm({
  articleId,
  slug,
  parentId,
  autoFocus = false,
  onCancel,
  onPosted,
}: {
  articleId: string;
  slug: string;
  parentId?: number;
  autoFocus?: boolean;
  onCancel?: () => void;
  onPosted?: () => void;
}) {
  const [text, setText] = useState("");
  const [state, action, pending] = useActionState<State, FormData>(async (previous, formData) => {
    const result = await postArticleComment(previous, formData);
    if (result.ok) {
      setText("");
      onPosted?.();
    }
    return result;
  }, {});
  const id = useId();
  const reply = Boolean(parentId);
  return (
    <form action={action} className={cn("mt-4", reply && "mt-3")}>
      <input type="hidden" name="articleId" value={articleId} />
      <input type="hidden" name="slug" value={slug} />
      {parentId ? <input type="hidden" name="parentId" value={parentId} /> : null}
      <label htmlFor={`${id}-body`} className={cn("block text-[14px] font-semibold text-navy", reply && "sr-only")}>
        {reply ? "Your reply" : "Add to the conversation"}
      </label>
      <textarea
        id={`${id}-body`}
        name="body"
        required
        minLength={2}
        maxLength={MAX}
        rows={reply ? 3 : 4}
        value={text}
        onChange={(event) => setText(event.target.value)}
        autoFocus={autoFocus}
        aria-describedby={`${id}-hint`}
        placeholder={reply ? "Write a reply…" : "What did this article stir in you? Share a thought, a question or a next step."}
        className="mt-2 block w-full resize-y rounded-xl border border-navy/15 bg-paper px-4 py-3 text-[16px] leading-relaxed text-ink shadow-xs outline-none transition-[border-color,box-shadow] placeholder:text-stone-500 focus:border-gold-dark focus:ring-4 focus:ring-gold/20 sm:text-[15px]"
      />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p id={`${id}-hint`} className="text-[12.5px] text-stone-500">
          {text.length > MAX - 200
            ? `${(MAX - text.length).toLocaleString("en-GB")} characters left.`
            : `Be kind and specific. Up to ${MAX.toLocaleString("en-GB")} characters.`}
        </p>
        <div className="flex items-center gap-2">
          {onCancel ? (
            <button type="button" onClick={onCancel} className={smallButton}>
              Cancel
            </button>
          ) : null}
          <button
            type="submit"
            disabled={pending}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-navy px-5 text-[14px] font-semibold text-paper transition-[background-color,transform] duration-150 hover:bg-navy-700 active:scale-[0.97] disabled:opacity-60"
          >
            {pending ? <Loader2 aria-hidden className="h-4 w-4 animate-spin" /> : null}
            {pending ? "Posting…" : reply ? "Post reply" : "Post comment"}
          </button>
        </div>
      </div>
      <Feedback state={state} />
    </form>
  );
}

/** Reply, delete, restore and report controls under one comment. */
export function CommentActions({
  commentId,
  articleId,
  slug,
  authorName,
  canReply,
  canDelete,
  deleteLabel,
  canRestore,
  canReport,
}: {
  commentId: number;
  articleId: string;
  slug: string;
  authorName: string;
  canReply: boolean;
  canDelete: boolean;
  deleteLabel: "Delete" | "Remove";
  canRestore: boolean;
  canReport: boolean;
}) {
  const [open, setOpen] = useState<"reply" | "delete" | "report" | null>(null);
  const [deleteState, deleteAction, deleting] = useActionState<State, FormData>(async (previous, formData) => {
    const result = await deleteArticleComment(previous, formData);
    if (result.ok) setOpen(null);
    return result;
  }, {});
  const [restoreState, restoreAction, restoring] = useActionState<State, FormData>(undoArticleCommentRemoval, {});
  const [reportState, reportAction, reporting] = useActionState<State, FormData>(flagArticleComment, {});
  const id = useId();
  if (!canReply && !canDelete && !canRestore && !canReport) return null;
  const toggle = (panel: "reply" | "delete" | "report") => setOpen((current) => (current === panel ? null : panel));

  return (
    <div className="mt-1.5">
      <div className="-ml-3 flex flex-wrap items-center gap-1">
        {canReply ? (
          <button type="button" className={smallButton} aria-expanded={open === "reply"} aria-controls={`${id}-reply`} onClick={() => toggle("reply")}>
            <MessageSquareReply aria-hidden className="h-4 w-4" /> Reply
          </button>
        ) : null}
        {canDelete ? (
          <button type="button" className={smallButton} aria-expanded={open === "delete"} aria-controls={`${id}-delete`} onClick={() => toggle("delete")}>
            <Trash2 aria-hidden className="h-4 w-4" /> {deleteLabel}
          </button>
        ) : null}
        {canRestore ? (
          <form action={restoreAction}>
            <input type="hidden" name="commentId" value={commentId} />
            <input type="hidden" name="slug" value={slug} />
            <button type="submit" disabled={restoring} className={smallButton}>
              <RotateCcw aria-hidden className="h-4 w-4" /> Restore
            </button>
          </form>
        ) : null}
        {canReport ? (
          <button type="button" className={smallButton} aria-expanded={open === "report"} aria-controls={`${id}-report`} onClick={() => toggle("report")}>
            <Flag aria-hidden className="h-4 w-4" /> Report
          </button>
        ) : null}
      </div>
      <Feedback state={restoreState} />
      {open !== "delete" ? <Feedback state={deleteState} /> : null}

      {open === "reply" ? (
        <div id={`${id}-reply`}>
          <CommentForm articleId={articleId} slug={slug} parentId={commentId} autoFocus onCancel={() => setOpen(null)} onPosted={() => setOpen(null)} />
        </div>
      ) : null}

      {open === "delete" ? (
        <form id={`${id}-delete`} action={deleteAction} className="mt-2 rounded-xl border border-rose-200 bg-rose-50/70 p-4">
          <input type="hidden" name="commentId" value={commentId} />
          <input type="hidden" name="slug" value={slug} />
          <p className="text-[14px] text-rose-900">
            {deleteLabel === "Delete" ? "Delete your comment? Replies to it stay visible." : `Remove ${authorName}’s comment from public view? You can restore it later.`}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="submit" disabled={deleting} className="inline-flex h-10 items-center rounded-full bg-rose-700 px-4 text-[13px] font-semibold text-white hover:bg-rose-800 disabled:opacity-60">
              {deleting ? "Working…" : `Yes, ${deleteLabel.toLowerCase()}`}
            </button>
            <button type="button" onClick={() => setOpen(null)} className={smallButton}>
              Keep it
            </button>
          </div>
          <Feedback state={deleteState} />
        </form>
      ) : null}

      {open === "report" ? (
        reportState.ok ? (
          <Feedback state={reportState} />
        ) : (
          <form id={`${id}-report`} action={reportAction} className="mt-2 rounded-xl border border-navy/10 bg-cream/60 p-4">
            <input type="hidden" name="commentId" value={commentId} />
            <label htmlFor={`${id}-reason`} className="block text-[13px] font-semibold text-navy">
              Why should moderators look at this comment?
            </label>
            <select
              id={`${id}-reason`}
              name="reason"
              required
              defaultValue=""
              className="mt-2 block h-11 w-full rounded-xl border border-navy/15 bg-paper px-3 text-[16px] text-ink sm:text-[14px]"
            >
              <option value="" disabled>
                Choose a reason
              </option>
              {REPORT_REASONS.map((reason) => (
                <option key={reason} value={reason}>
                  {reason}
                </option>
              ))}
            </select>
            <label htmlFor={`${id}-detail`} className="mt-3 block text-[13px] font-semibold text-navy">
              Anything else? <span className="font-normal text-stone-500">(optional)</span>
            </label>
            <input
              id={`${id}-detail`}
              name="detail"
              maxLength={500}
              className="mt-2 block h-11 w-full rounded-xl border border-navy/15 bg-paper px-3 text-[16px] text-ink sm:text-[14px]"
            />
            <div className="mt-3 flex gap-2">
              <button type="submit" disabled={reporting} className="inline-flex h-10 items-center rounded-full bg-navy px-4 text-[13px] font-semibold text-paper hover:bg-navy-700 disabled:opacity-60">
                {reporting ? "Sending…" : "Send report"}
              </button>
              <button type="button" onClick={() => setOpen(null)} className={smallButton}>
                Cancel
              </button>
            </div>
            <Feedback state={reportState} />
          </form>
        )
      ) : null}
    </div>
  );
}
