-- Reader comments on Journal articles, with one level of replies (README section 8: comments, replies, moderation).

create table if not exists public.article_comments (
  id serial primary key,
  article_id uuid not null references public.articles(id) on delete cascade,
  parent_id integer references public.article_comments(id) on delete cascade,
  author_id uuid references public.profiles(id) on delete set null,
  author_name varchar(140) not null,
  body text not null,
  is_removed boolean not null default false,
  removed_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint article_comments_body_length check (char_length(body) between 1 and 2000)
);

create index if not exists article_comments_article_idx on public.article_comments (article_id, created_at);
create index if not exists article_comments_author_idx on public.article_comments (author_id, created_at);

alter table public.article_comments enable row level security;

revoke all on table public.article_comments from public, anon, authenticated;
revoke all on sequence public.article_comments_id_seq from public, anon, authenticated;
grant select, insert, update, delete on table public.article_comments to purpose_app;
grant usage, select on sequence public.article_comments_id_seq to purpose_app;

create policy article_comments_backend_access on public.article_comments for all to purpose_app using (true) with check (true);
