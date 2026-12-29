import "../journal.css";
import { publicUrl } from "@/lib/site-url";
import { CoverImage } from "@/components/site/cover-image";
import { editorialImage } from "@/lib/media";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Mail, Share2 } from "lucide-react";
import { ArticleCard } from "@/components/site/article-card";
import { ArticleComments } from "@/components/blog/article-comments";
import { Clipping } from "@/components/blog/journal";
import { ReadingProgress } from "@/components/site/reading-progress";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { accentClasses } from "@/components/site/principle-icon";
import { renderRichText } from "@/lib/markdown";
import { ROLE_DEFINITIONS } from "@/lib/rbac";
import { cn } from "@/lib/utils";
import { getArticleBySlug, publishDueArticles } from "@/db/queries";
import { getSessionUser } from "@/lib/auth";
import { serializeStructuredData } from "@/lib/structured-data";
import { PersonPhoto } from "@/components/ui/person-photo";
import { photosFor } from "@/db/photos";

export const dynamic = "force-dynamic";

const ROLE_LABELS = new Set(ROLE_DEFINITIONS.map((role) => role.name.toLowerCase()));
const longDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Kampala" });

/** A profile title worth printing: not empty and not just the account's role label ("Super Admin"). */
function bylineTitle(title: string | null | undefined, headline: string | null | undefined) {
  const value = (headline || title || "").trim();
  return value && !ROLE_LABELS.has(value.toLowerCase()) ? value : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug).catch(() => null);
  if (!article) return { title: "Article not found" };
  return {
    // An editor's SEO title is used exactly as written; plain titles get the site name appended.
    title: article.seoTitle ? { absolute: article.seoTitle } : article.title,
    description: article.seoDescription ?? article.excerpt ?? undefined,
    alternates: { canonical: publicUrl(`/blog/${article.slug}`) },
    openGraph: {
      title: article.title,
      description: article.excerpt ?? undefined,
      type: "article",
      publishedTime: article.publishedAt?.toISOString(),
      authors: [article.authorName],
      images: article.coverImageUrl ? [{ url: article.coverImageUrl }] : undefined,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  await publishDueArticles().catch(() => 0);
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const accent = accentClasses(article.categoryAccent);
  const shareUrl = publicUrl(`/blog/${article.slug}`);
  const shareText = encodeURIComponent(article.title);
  const coverSrc = article.coverImageUrl || editorialImage(article.categorySlug);
  const authorPhoto = (await photosFor([article.authorId], await getSessionUser())).get(article.authorId);
  const authorRole = bylineTitle(article.authorTitle, article.authorHeadline);
  const published = article.publishedAt ? longDate.format(article.publishedAt) : null;

  return (
    <article className="jr-desk pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeStructuredData({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: article.title,
            description: article.excerpt ?? article.seoDescription,
            image: article.coverImageUrl ?? undefined,
            datePublished: article.publishedAt?.toISOString(),
            dateModified: article.updatedAt?.toISOString(),
            author: { "@type": "Person", name: article.authorName },
            publisher: { "@type": "Organization", name: "Purpose Course" },
            mainEntityOfPage: shareUrl,
            articleSection: article.categoryName ?? undefined,
            keywords: article.tags.map((tag) => tag.name).join(", "),
          }),
        }}
      />
      <ReadingProgress />

      <div className="shell pt-6 sm:pt-10">
        <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 text-[13px] font-semibold text-[#3f3a30] hover:text-navy">
          <ArrowLeft aria-hidden className="h-4 w-4" /> Back to the Journal
        </Link>

        <div className="jr-sheet mt-3 px-5 pb-12 pt-6 sm:px-10 sm:pt-8 lg:px-14" data-fold="none">
          <div className="jr-dateline">
            <span>The Purpose Journal</span>
            {article.categoryName ? (
              <Link href={`/blog?category=${article.categorySlug}`} className="inline-flex min-h-8 items-center gap-2 hover:text-navy">
                <span aria-hidden className={cn("h-2.5 w-2.5 rounded-full", accent.bg)} />
                {article.categoryName}
                {article.principleQuestion ? <span className="font-medium normal-case tracking-normal">· {article.principleQuestion}</span> : null}
              </Link>
            ) : null}
            {published ? <span>{published}</span> : null}
          </div>

          <header className="mx-auto max-w-3xl pt-8 text-center sm:pt-10">
            <h1 className="font-serif text-[2.3rem] font-semibold leading-[1.05] tracking-[-0.025em] text-[#1a1d24] text-balance sm:text-5xl lg:text-[3.5rem]">
              {article.title}
            </h1>
            {article.subtitle ? (
              <p className="mx-auto mt-4 max-w-2xl font-serif text-xl italic leading-relaxed text-[#4a4438]">{article.subtitle}</p>
            ) : null}
            <p className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#3f3a30]">
              <span>By {article.authorName}</span>
              {authorRole ? <span className="font-medium normal-case tracking-normal text-[#5b5446]">{authorRole}</span> : null}
              <span aria-hidden>·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden className="h-3.5 w-3.5" /> {article.readingMinutes} min read
              </span>
            </p>
          </header>
          <div aria-hidden className="jr-rule mx-auto mt-6 max-w-3xl" />

          <figure className="mx-auto mt-8 max-w-4xl">
            <div className="jr-print relative aspect-[16/9] overflow-hidden rounded-[2px]">
              <CoverImage
                src={coverSrc}
                alt={article.coverImageUrl ? (article.coverAlt ?? "") : ""}
                eager
                sizes="(min-width: 1024px) 56rem, 100vw"
              />
            </div>
            {article.coverImageUrl && article.coverAlt ? (
              <figcaption className="mt-2 text-center text-[12.5px] italic text-[#5b5446]">{article.coverAlt}</figcaption>
            ) : null}
          </figure>

          <div className="mx-auto mt-10 grid max-w-5xl gap-12 lg:grid-cols-[minmax(0,1fr)_16.5rem]">
            <div className="min-w-0">
              <div className="prose-editorial jr-article max-w-[42rem]">{renderRichText(article.body)}</div>

              <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-[rgba(26,29,36,0.25)] pt-6">
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#5b5446]">Share</span>
                {[
                  { href: `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`, label: "X / Twitter" },
                  { href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, label: "Facebook" },
                  { href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`, label: "LinkedIn" },
                  { href: `mailto:?subject=${shareText}&body=${shareUrl}`, label: "Email" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[rgba(26,29,36,0.2)] bg-[#fbf8ef] px-3.5 text-[12.5px] text-[#3f3a30] transition-colors hover:border-gold hover:text-gold-dark"
                  >
                    {item.label === "Email" ? <Mail aria-hidden className="h-3.5 w-3.5" /> : <Share2 aria-hidden className="h-3.5 w-3.5" />}
                    {item.label}
                  </a>
                ))}
              </div>

              {article.tags.length ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <Link
                      key={tag.id}
                      href={`/blog?tag=${tag.slug}`}
                      className="inline-flex min-h-9 items-center rounded-full border border-[rgba(26,29,36,0.15)] px-3 text-[12.5px] text-[#4a4438] transition-colors hover:border-[rgba(26,29,36,0.4)] hover:text-navy"
                    >
                      #{tag.name}
                    </Link>
                  ))}
                </div>
              ) : null}

              <div className="mt-12 border-y-2 border-double border-[rgba(26,29,36,0.4)] py-6">
                <div className="flex items-start gap-4">
                  <span aria-hidden className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy font-serif text-base text-paper">
                    <PersonPhoto name={article.authorName} src={authorPhoto} size={48} />
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-dark">About the author</p>
                    <p className="mt-1 font-serif text-xl text-[#1a1d24]">{article.authorName}</p>
                    {authorRole ? <p className="text-[13px] text-[#5b5446]">{authorRole}</p> : null}
                    <p className="mt-2 text-[14px] leading-relaxed text-[#3f3a30]">
                      {article.authorBio?.trim() || "Writes for the Purpose Journal, published by the School of Purpose & Leadership."}
                    </p>
                  </div>
                </div>
              </div>

              <ArticleComments articleId={article.id} slug={article.slug} />
            </div>

            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-[3px] border border-[rgba(26,29,36,0.18)] bg-[#fbf8ef] p-5">
                <p className="border-b border-[rgba(26,29,36,0.35)] pb-2 text-[12px] font-bold uppercase tracking-[0.16em] text-[#3f3a30]">In this section</p>
                <div className="mt-1">
                  {article.related.length ? (
                    article.related.map((related) => <ArticleCard key={related.id} article={related} variant="minimal" />)
                  ) : (
                    <p className="py-3 text-sm text-[#4a4438]">More writing is on the way.</p>
                  )}
                </div>
              </div>

              <div className="rounded-[3px] bg-navy p-5 text-paper shadow-[0_18px_40px_-26px_rgba(10,26,48,0.7)]">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-gold">The Purpose Letter</p>
                <p className="mt-2 font-serif text-lg leading-snug">One thoughtful letter every Thursday.</p>
                <div className="mt-4">
                  <NewsletterForm variant="dark" source={`article:${article.slug}`} />
                </div>
              </div>
            </aside>
          </div>
        </div>

        {article.related.length ? (
          <section aria-labelledby="keep-reading" className="mt-16">
            <div className="flex items-center gap-4">
              <h2 id="keep-reading" className="font-serif text-[1.6rem] text-[#1a1d24]">Keep reading</h2>
              <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-[rgba(26,29,36,0.35)] to-transparent" />
              <Link href="/blog" className="inline-flex min-h-11 items-center text-[12px] font-semibold uppercase tracking-[0.12em] text-[#3f3a30] hover:text-navy">
                All articles →
              </Link>
            </div>
            <ul className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {article.related.map((related) => (
                <Clipping key={`bottom-${related.id}`} article={related} />
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </article>
  );
}
