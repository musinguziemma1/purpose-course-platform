import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import dotenv from "dotenv";
import pg from "pg";

let client, comments, appPool, articleId, draftId;
const users = [], actors = {}, key = randomUUID();

before(async () => {
  const env = dotenv.parse(readFileSync(".env"));
  const url = new URL(env.DATABASE_URL);
  assert.ok(["127.0.0.1", "localhost"].includes(url.hostname) && url.port === "54329", "Comment fixtures require local PostgreSQL.");
  process.env.DATABASE_URL = env.DATABASE_URL;
  comments = await import("../src/db/article-comments.ts");
  appPool = (await import("../src/db/index.ts")).pool;
  client = new pg.Client({ connectionString: env.DATABASE_URL });
  await client.connect();
  for (const [name, role] of [["writer", "author"], ["reader", "student"], ["other", "student"], ["moderator", "moderator"], ["visitor", "guest"]]) {
    const email = `${key}-${name}@example.invalid`;
    const userId = (await client.query("insert into users(email,password_hash) values($1,'unused-test-hash') returning id", [email])).rows[0].id;
    users.push(userId);
    const permissions = (await client.query("select permissions from roles where slug=$1", [role])).rows[0].permissions;
    const profileId = (await client.query("insert into profiles(user_id,role_id,full_name,slug) select $1,id,$2,$3 from roles where slug=$4 returning id", [userId, name, `${key}-${name}`, role])).rows[0].id;
    actors[name] = { profileId, userId, email, fullName: name, roleSlug: role, permissions };
  }
  const insertArticle = (slug, status) =>
    client.query("insert into articles(slug,title,body,status,author_id,published_at) values($1,$2,'Body',$3,$4,now()) returning id", [slug, `${key} ${status}`, status, actors.writer.profileId]);
  articleId = (await insertArticle(`${key}-published`, "published")).rows[0].id;
  draftId = (await insertArticle(`${key}-draft`, "draft")).rows[0].id;
});

after(async () => {
  await client?.query("delete from content_reports where target_type='article_comment' and reporter_id = any($1::uuid[])", [Object.values(actors).map((a) => a.profileId)]);
  await client?.query("delete from articles where id = any($1::uuid[])", [[articleId, draftId].filter(Boolean)]);
  await client?.query("delete from notifications where recipient_id = any($1::uuid[])", [Object.values(actors).map((a) => a.profileId)]);
  await client?.query("delete from activity_logs where actor_id = any($1::uuid[])", [Object.values(actors).map((a) => a.profileId)]);
  await client?.query("delete from users where id = any($1::uuid[])", [users]);
  await client?.end();
  await appPool?.end();
});

const post = (actor, body, extra = {}) => comments.createArticleComment({ articleId, body, ...extra }, actor);

test("bodies are cleaned and permissions follow community roles", () => {
  assert.equal(comments.cleanCommentBody("  Hello\r\n\r\n\r\n\r\nworld\u0007 "), "Hello\n\nworld");
  assert.equal(comments.canComment(actors.reader), true);
  assert.equal(comments.canComment(actors.visitor), false);
  assert.equal(comments.canComment(null), false);
  assert.equal(comments.canModerateComments(actors.moderator), true);
  assert.equal(comments.canModerateComments(actors.reader), false);
});

test("only members comment, only on published articles, within length limits", async () => {
  assert.match((await post(null, "Hello there")).error, /Sign in/);
  assert.match((await post(actors.visitor, "Hello there")).error, /read comments but not post/);
  assert.match((await post(actors.reader, " ")).error, /Write your comment/);
  assert.match((await post(actors.reader, "x".repeat(2001))).error, /under 2,000/);
  assert.match((await comments.createArticleComment({ articleId: draftId, body: "Too early" }, actors.reader)).error, /closed/);
  const created = await post(actors.reader, "This reframed how I see my work.");
  assert.ok(created.ok && created.commentId, JSON.stringify(created));
  assert.match((await post(actors.reader, "This reframed how I see my work.")).error, /already posted/);
});

test("replies go one level deep and notify the right people", async () => {
  const top = await post(actors.other, `${key} question about step two`);
  assert.ok(top.ok);
  const reply = await post(actors.writer, "Start with one ability you can practise this week.", { parentId: top.commentId });
  assert.ok(reply.ok, JSON.stringify(reply));
  assert.match((await post(actors.reader, "Replying to a reply", { parentId: reply.commentId })).error, /no longer available/);
  const notices = (await client.query("select recipient_id, template_key from notifications where dedupe_key = any($1::text[])", [[`journal-comment:${top.commentId}`, `journal-comment:${reply.commentId}`]])).rows;
  assert.deepEqual(notices.map((n) => `${n.recipient_id === actors.writer.profileId ? "writer" : n.recipient_id === actors.other.profileId ? "other" : "?"}:${n.template_key}`).sort(), ["other:journal.reply", "writer:journal.comment"]);
  const tree = await comments.getArticleComments(articleId);
  const thread = tree.comments.find((c) => c.id === top.commentId);
  assert.equal(thread.replies.length, 1);
  assert.equal(thread.replies[0].isArticleAuthor, true);
});

test("authors delete their own; moderators remove and restore; placeholders keep replies readable", async () => {
  const mine = await post(actors.other, `${key} a thought I will retract`);
  assert.match((await comments.removeArticleComment(mine.commentId, actors.reader)).error, /only delete your own/);
  assert.ok((await comments.removeArticleComment(mine.commentId, actors.other)).ok);
  let tree = await comments.getArticleComments(articleId);
  assert.equal(tree.comments.some((c) => c.id === mine.commentId), false, "Removed comments without replies disappear.");

  const parent = tree.comments.find((c) => c.replies.length > 0);
  assert.ok((await comments.removeArticleComment(parent.id, actors.moderator)).ok);
  tree = await comments.getArticleComments(articleId);
  const placeholder = tree.comments.find((c) => c.id === parent.id);
  assert.equal(placeholder.isRemoved, true);
  assert.equal(placeholder.body, "", "Public readers never receive removed text.");
  assert.equal(placeholder.replies.length, 1);
  const forModerator = await comments.getArticleComments(articleId, { includeRemoved: true });
  assert.ok(forModerator.comments.find((c) => c.id === mine.commentId)?.body.includes("retract"));

  assert.match((await comments.restoreArticleComment(parent.id, actors.reader)).error, /Only moderators/);
  assert.ok((await comments.restoreArticleComment(parent.id, actors.moderator)).ok);
  tree = await comments.getArticleComments(articleId);
  assert.equal(tree.comments.find((c) => c.id === parent.id).isRemoved, false);
  assert.equal(tree.count, tree.comments.reduce((sum, c) => sum + (c.isRemoved ? 0 : 1) + c.replies.filter((r) => !r.isRemoved).length, 0));
});

test("reports reach the moderation queue once per reader", async () => {
  const target = (await comments.getArticleComments(articleId)).comments[0];
  assert.match((await comments.reportArticleComment({ commentId: target.id, reason: "Because" }, actors.other)).error, /reason/);
  assert.ok((await comments.reportArticleComment({ commentId: target.id, reason: "Off-topic" }, actors.other)).ok);
  assert.match((await comments.reportArticleComment({ commentId: target.id, reason: "Off-topic" }, actors.other)).message, /already reported/);
  const reports = (await client.query("select detail from content_reports where target_type='article_comment' and target_id=$1 and reporter_id=$2", [target.id, actors.other.profileId])).rows;
  assert.equal(reports.length, 1);
  assert.match(reports[0].detail, new RegExp(`/blog/${key}-published#comment-${target.id}`));
});

test("readers are rate limited", async () => {
  for (let i = 0; i < 6; i += 1) await client.query("insert into article_comments(article_id,author_id,author_name,body) values($1,$2,'moderator',$3)", [articleId, actors.moderator.profileId, `${key} burst ${i}`]);
  assert.match((await post(actors.moderator, `${key} one more`)).error, /commenting quickly/);
});
