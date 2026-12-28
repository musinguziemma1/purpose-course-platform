import { cookies } from "next/headers";
import { GOOGLE_APPLICANT_COOKIE, googleConfiguration, openApplicant } from "@/lib/google-auth";

/** The applicant Google has just verified, read from the sealed cookie. Never trust a form field for this. */
export async function googleApplicant() {
  const config = googleConfiguration();
  return config ? openApplicant((await cookies()).get(GOOGLE_APPLICANT_COOKIE)?.value, config.clientSecret) : null;
}
