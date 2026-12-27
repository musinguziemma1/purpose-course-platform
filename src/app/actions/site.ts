"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { activityLogs, siteSettings } from "@/db/schema";
import { joinWaitlist, type WaitlistState } from "@/db/waitlist";
import { getSessionUser, canManageSettings } from "@/lib/auth";
import { contactRateKey } from "@/lib/contact";

export type EnrollState = WaitlistState;

export async function enrollAction(_prev: EnrollState, formData: FormData): Promise<EnrollState> {
  try {
    const result = await joinWaitlist(
      {
        fullName: String(formData.get("fullName") ?? ""),
        email: String(formData.get("email") ?? ""),
        levelSlug: String(formData.get("level") ?? ""),
        notes: String(formData.get("notes") ?? ""),
      },
      contactRateKey(await headers()),
    );
    if (result.ok) revalidatePath("/course");
    return result;
  } catch {
    return { error: "We could not save your request. Please try again." };
  }
}

export async function updateSettings(formData: FormData) {
  const user = await getSessionUser();
  if (!user || !canManageSettings(user)) return;

  const updates: { key: string; value: string }[] = [];
  for (const [key, value] of formData.entries()) {
    if (typeof value !== "string") continue;
    if (!key.startsWith("setting.")) continue;
    updates.push({ key: key.replace("setting.", ""), value });
  }

  for (const update of updates) {
    await db
      .insert(siteSettings)
      .values({ key: update.key, value: update.value, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: siteSettings.key,
        set: { value: update.value, updatedAt: new Date() },
      });
  }

  await db.insert(activityLogs).values({
    actorId: user.profileId,
    action: "settings.updated",
    entityType: "site_settings",
    description: `Updated ${updates.length} site settings.`,
  });

  revalidatePath("/admin/settings");
  revalidatePath("/");
  revalidatePath("/about");
}
