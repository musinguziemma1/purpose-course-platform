import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { CommentActions, CommentForm } from "@/components/blog/comment-controls";
import { FeaturePending } from "@/components/ui/feature-pending";
import { canComment, canModerateComments, getArticleComments, type ArticleComment } from "@/db/article-comments";
import { getSessionUser, type SessionUser } from "@/lib/auth";
import { PersonPhoto } from "@/components/ui/person-photo";
import { photosFor } from "@/db/photos";

const when = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Africa/Kampala" });

type Context = { articleId: string; slug: string; viewer: SessionUser | null; moderator: boolean; mayComment: boolean; photos: Map<string, string> };

function CommentItem({ comment, context, reply = false }: { comment: ArticleComment; context: Context; reply?: boolean }) {
  const own = Boolean(context.viewer && comment.authorId === context.viewer.profileId);
  return (
    <li id={`comment-${comment.id}`} className="scroll-mt-28">
      <div className="flex gap-3.5">
        <span
          aria-hidden
          className={
            reply
              ? "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream font-serif text-[13px] text-navy ring-1 ring-navy/10"
              : "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy font-serif text-sm text-paper"
          }
        >
          <PersonPhoto name={comment.authorName} src={context.photos.get(comment.authorId ?? "")} size={reply ? 36 : 44} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-[15px] font-semibold text-navy">{comment.authorName}</span>
            {comment.isArticleAuthor ? (
              <span className="rounded-full bg-gold/20 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-gold-dark">Author</span>
            ) : comment.isStaff ? (
              <span className="rounded-full bg-navy/8 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-navy">Purpose Course team</span>
            ) : null}
            <time dateTime={comment.createdAt.toISOString()} className="text-[12.5px] text-stone-500">
              {when.format(comment.createdAt)}
            </time>
          </p>
          {comment.isRemoved ? (
            context.moderator ? (
              <div className="mt-1.5 rounded-lg border border-dashed border-rose-300 bg-rose-50/50 px-3 py-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-rose-700">Removed from public view</p>
                <p className="mt-1 whitespace-pre-line break-words text-[14px] leading-relaxed text-stone-600">{comment.body}</p>
              </div>
            ) : (
              <p className="mt-1.5 text-[14px] italic text-stone-500">This comment was removed.</p>
            )
          ) : (
            <p className="mt-1.5 whitespace-pre-line break-words text-[15px] leading-relaxed text-stone-700">{comment.body}</p>
          )}
          <CommentActions
            commentId={comment.id}
            articleId={context.articleId}
            slug={context.slug}
            authorName={comment.authorName}
            canReply={!reply && !comment.isRemoved && context.mayComment}
            canDelete={!comment.isRemoved && (own || context.moderator)}
            deleteLabel={own ? "Delete" : "Remove"}
            canRestore={comment.isRemoved && context.moderator}
            canReport={Boolean(context.viewer) && !own && !comment.isRemoved}
          />
          {comment.replies.length ? (
            <ol className="mt-5 space-y-5 border-l-2 border-gold/30 pl-4 sm:pl-6" aria-label={`Replies to ${comment.authorName}`}>
              {comment.replies.map((replyComment) => (
                <CommentItem key={replyComment.id} comment={replyComment} context={context} reply />
              ))}
            </ol>
          ) : null}
        </div>
      </div>
    </li>
  );
}

/** Reader conversation under a Journal article. */
export async function ArticleComments({ articleId, slug }: { articleId: string; slug: string }) {
  const viewer = await getSessionUser();
  const moderator = canModerateComments(viewer);
  const data = await getArticleComments(articleId, { includeRemoved: moderator });
  if (!data) {
    return moderator ? (
      <section className="mt-14 border-t border-navy/10 pt-10">
        <FeaturePending feature="Article comments" staff />
      </section>
    ) : null;
  }
  const mayComment = canComment(viewer);
  const photos = await photosFor(data.comments.flatMap((comment) => [comment.authorId, ...comment.replies.map((reply) => reply.authorId)]), viewer);
  const context: Context = { articleId, slug, viewer, moderator, mayComment, photos };
  const next = encodeURIComponent(`/blog/${slug}#comments`);

  return (
    <section id="comments" aria-labelledby="comments-title" className="mt-14 scroll-mt-28 border-t border-navy/10 pt-10">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="comments-title" className="flex items-center gap-3 font-serif text-3xl text-navy">
          <MessageCircle aria-hidden className="h-6 w-6 text-gold-dark" />
          Conversation
          <span className="font-sans text-[15px] font-medium text-stone-500">
            {data.count === 1 ? "1 comment" : `${data.count} comments`}
          </span>
        </h2>
      </div>

      {viewer ? (
        mayComment ? (
          <CommentForm articleId={articleId} slug={slug} />
        ) : (
          <p className="mt-4 rounded-xl border border-navy/10 bg-cream/60 p-4 text-[14px] text-stone-700">
            Your account can read the conversation but not post in it.
          </p>
        )
      ) : (
        <div className="mt-5 rounded-2xl border border-navy/10 bg-cream/60 p-5 sm:p-6">
          <p className="font-serif text-xl text-navy">Join the conversation</p>
          <p className="mt-1.5 text-[14px] leading-relaxed text-stone-600">
            Sign in to share a thought or ask a question. Comments come from members of the Purpose Course community.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href={`/login?next=${next}`} className="inline-flex h-11 items-center rounded-full bg-navy px-5 text-[14px] font-semibold text-paper transition-colors hover:bg-navy-700">
              Sign in to comment
            </Link>
            <Link href="/signup" className="inline-flex h-11 items-center rounded-full border border-navy/20 px-5 text-[14px] font-semibold text-navy transition-colors hover:bg-navy/5">
              Apply for an account
            </Link>
          </div>
        </div>
      )}

      {data.comments.length ? (
        <ol className="mt-10 space-y-8">
          {data.comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} context={context} />
          ))}
        </ol>
      ) : (
        <p className="mt-8 text-[15px] text-stone-600">No comments yet. Be the first to share what this article stirred in you.</p>
      )}
    </section>
  );
}
