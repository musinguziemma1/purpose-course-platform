/** Profile photo rules shared by the server, the browser and next.config.ts. No Node or DOM imports. */

const GOOGLE_PHOTO_HOSTS = ["lh3", "lh4", "lh5", "lh6"].map((name) => `${name}.googleusercontent.com`);

/** Image hosts the site may fetch, resize and serve itself, so visitors never contact them directly. */
export const REMOTE_IMAGE_HOSTS = [...GOOGLE_PHOTO_HOSTS, "images.pexels.com", "images.unsplash.com", "res.cloudinary.com"];

function httpsHost(url: string) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && !parsed.port && !parsed.username ? parsed.hostname : null;
  } catch {
    return null;
  }
}

export const isGooglePhoto = (url: string | null | undefined) => GOOGLE_PHOTO_HOSTS.includes(httpsHost(url ?? "") ?? "");

/** True when next/image can resize the photo; anything else is loaded exactly as written. */
export const canResizePhoto = (url: string) => REMOTE_IMAGE_HOSTS.includes(httpsHost(url) ?? "");

/** Photos served by this site. Others would let their host see who is viewing the page. */
export const isServedHere = (url: string) => url.startsWith("/api/media/") || canResizePhoto(url);

/** The picture from a verified Google ID token at a size that stays sharp, or null if it is not one. */
export function googlePhotoUrl(picture: string | null | undefined) {
  if (!picture || picture.length > 2000 || !isGooglePhoto(picture)) return null;
  // Google offers 96px by default: "…=s96-c" today, "…/s96-c/photo.jpg" for older accounts.
  return picture.replace(/=s\d+(-c)?$/, "=s256-c").replace(/\/s\d+(-c)?\/(?=[^/]+$)/, "/s256-c/");
}
