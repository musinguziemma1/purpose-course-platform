import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import dotenv from "dotenv";
import pg from "pg";
import { REMOTE_IMAGE_HOSTS, canResizePhoto, googlePhotoUrl, isGooglePhoto } from "../src/lib/photos.ts";

const key = randomUUID(), people = {};
const picture = "https://lh3.googleusercontent.com/a/ACg8ocFixture=s96-c", stored = "https://lh3.googleusercontent.com/a/ACg8ocFixture=s256-c";
let client, google, photos, settings, appPool;

before(async () => {
  const env = dotenv.parse(readFileSync(".env")), uri = new URL(env.DATABASE_URL);
  assert.ok(uri.hostname === "127.0.0.1" && uri.port === "54329", "Photo fixtures require project-local PostgreSQL.");
  process.env.DATABASE_URL = env.DATABASE_URL;
  google = await import("../src/db/google-sign-in.ts");
  photos = await import("../src/db/photos.ts");
  settings = await import("../src/db/profile-settings.ts");
  appPool = (await import("../src/db/index.ts")).pool;
  client = new pg.Client({ connectionString: env.DATABASE_URL });
  await client.connect();
  for (const [name, slug, active] of [["mentor", "mentor", true], ["learner", "student", true], ["other", "student", true], ["left", "mentor", false]]) {
    const email = `${key}-${name}@example.invalid`;
    const userId = (await client.query("insert into users(email,password_hash,is_active) values($1,'unused',$2) returning id", [email, active])).rows[0].id;
    const profileId = (await client.query("insert into profiles(user_id,role_id,full_name,slug) select $1,id,$2,$2 from roles where slug=$3 returning id", [userId, `${key}-${name}`, slug])).rows[0].id;
    people[name] = { userId, profileId, email, fullName: name, roleSlug: slug, permissions: [] };
  }
});

after(async () => {
  await client?.query("delete from users where email like $1", [`${key}%`]);
  await client?.end();
  await appPool?.end();
});

const photoOf = async (name) => (await client.query("select avatar_url from profiles where id=$1", [people[name].profileId])).rows[0].avatar_url;
const setPhoto = (name, url) => client.query("update profiles set avatar_url=$2 where id=$1", [people[name].profileId, url]);
const details = { fullName: "Fixture Person", title: "", bio: "A short introduction for the photo fixture.", phone: "+256700000000", location: "Kampala, Uganda", timezone: "Africa/Kampala" };

test("only pictures hosted by Google are accepted, at a size that stays sharp", () => {
  assert.equal(googlePhotoUrl(picture), stored);
  assert.equal(googlePhotoUrl("https://lh5.googleusercontent.com/-a/b/c/s96-c/photo.jpg"), "https://lh5.googleusercontent.com/-a/b/c/s256-c/photo.jpg");
  assert.equal(googlePhotoUrl("https://lh3.googleusercontent.com/a/plain"), "https://lh3.googleusercontent.com/a/plain");
  for (const bad of [undefined, "", "not a url", "http://lh3.googleusercontent.com/a/x=s96-c", "https://lh3.googleusercontent.com.evil.example/a", "https://evil.example/?lh3.googleusercontent.com", "https://user@lh3.googleusercontent.com/a", "https://lh3.googleusercontent.com:8443/a", `https://lh3.googleusercontent.com/${"a".repeat(2000)}`]) {
    assert.equal(googlePhotoUrl(bad), null, String(bad).slice(0, 80));
    assert.equal(isGooglePhoto(bad) && String(bad).length < 2000, false);
  }
  assert.ok(REMOTE_IMAGE_HOSTS.every((host) => canResizePhoto(`https://${host}/photo.jpg`)));
});

test("a Google sign-in fills and refreshes the photo but never overrides the person's choice", async () => {
  const { userId } = people.learner;
  await google.syncGooglePhoto(userId, "https://evil.example/tracker.png");
  assert.equal(await photoOf("learner"), null);
  await google.syncGooglePhoto(userId, picture);
  assert.equal(await photoOf("learner"), stored);
  await google.syncGooglePhoto(userId, undefined);
  assert.equal(await photoOf("learner"), stored, "A sign-in without a picture keeps the last one.");
  await google.syncGooglePhoto(userId, picture.replace("Fixture", "Newer"));
  assert.equal(await photoOf("learner"), stored.replace("Fixture", "Newer"));
  assert.equal(await photoOf("other"), null, "Nobody else changes.");

  await setPhoto("learner", "https://images.unsplash.com/chosen.jpg");
  await google.syncGooglePhoto(userId, picture);
  assert.equal(await photoOf("learner"), "https://images.unsplash.com/chosen.jpg");
});

test("a removed photo stays removed, while a blank field that was never filled stays open to Google", async () => {
  const save = (name, avatarUrl) => settings.saveOwnProfile({ ...details, avatarUrl }, people[name]);
  await setPhoto("learner", stored);
  assert.equal((await save("learner", stored)).ok, true);
  assert.equal(await photoOf("learner"), stored);
  for (let round = 0; round < 2; round += 1) {
    assert.equal((await save("learner", "")).ok, true);
    await google.syncGooglePhoto(people.learner.userId, picture);
    assert.equal(await photoOf("learner"), "", "Saving again must not reopen it.");
  }
  assert.equal((await photos.photosFor([people.learner.profileId], people.mentor)).size, 0);
  assert.equal((await save("other", "")).ok, true);
  await google.syncGooglePhoto(people.other.userId, picture);
  assert.equal(await photoOf("other"), stored);
});

test("visitors see staff photos only, and deactivated people fall back to initials", async () => {
  const { mentor, learner, other, left } = people, ids = [mentor, learner, other, left].map((person) => person.profileId);
  await setPhoto("mentor", "https://faculty.example/portrait.jpg");
  await setPhoto("learner", stored);
  await setPhoto("other", "https://tracker.example/pixel.gif");
  await setPhoto("left", stored);
  const seen = (viewer) => Object.keys(people).filter((name) => visible.get(viewer).has(people[name].profileId));
  const visible = new Map([[null, await photos.photosFor(ids, null)], [mentor, await photos.photosFor([...ids, null, undefined, ids[0]], mentor)]]);
  assert.deepEqual(seen(null), ["mentor"]);
  assert.deepEqual(seen(mentor), ["mentor", "learner"], "A learner's photo on an unknown host would reveal who is viewing.");
  assert.equal(visible.get(mentor).get(learner.profileId), stored);
  assert.equal((await photos.photosFor([null, undefined], mentor)).size, 0);
});
