"use server";
import { cookies, headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { requestAdmission, reviewAdmission } from "@/db/admissions";
import { getSessionUser } from "@/lib/auth";
import { contactRateKey } from "@/lib/contact";
import { googleApplicant } from "@/lib/google-applicant";
import { GOOGLE_APPLICANT_COOKIE } from "@/lib/google-auth";
export type AdmissionState = { ok?: boolean; error?: string; message?: string };
export async function applyForAccount(
  _previous: AdmissionState,
  form: FormData,
): Promise<AdmissionState> {
  const viaGoogle = form.get("method") === "google";
  // The address comes from the sealed cookie, so a form can never claim one that Google did not verify.
  const applicant = viaGoogle ? await googleApplicant() : null;
  if (viaGoogle && !applicant)
    return {
      error:
        "Your Google confirmation has expired. Select “Choose another Google account” to confirm it again.",
    };
  const password = String(form.get("password") ?? "");
  if (!applicant && password !== String(form.get("confirmPassword") ?? ""))
    return { error: "Your passwords do not match." };
  try {
    const result: AdmissionState = await requestAdmission(
      {
        email: applicant?.email ?? String(form.get("email") ?? ""),
        googleVerified: Boolean(applicant),
        fullName: String(form.get("fullName") ?? ""),
        password,
        notes: String(form.get("notes") ?? ""),
        consent: form.get("consent") === "on",
        website: String(form.get("website") ?? ""),
      },
      contactRateKey(await headers()),
    );
    if (applicant && result.ok)
      (await cookies()).delete(GOOGLE_APPLICANT_COOKIE);
    return result;
  } catch {
    return {
      error:
        "Your application could not be saved. Please try again shortly or contact the course team.",
    };
  }
}
export async function decideAdmission(
  _previous: AdmissionState,
  form: FormData,
): Promise<AdmissionState> {
  const decision = String(form.get("decision") ?? "");
  if (decision !== "approve" && decision !== "decline")
    return { error: "Choose approve or decline." };
  const result = await reviewAdmission(
    String(form.get("id") ?? ""),
    decision,
    await getSessionUser(),
  );
  if ("ok" in result && result.ok) {
    revalidatePath("/admin/admissions");
    revalidatePath("/admin/people");
    revalidatePath("/admin/students");
  }
  return result;
}
