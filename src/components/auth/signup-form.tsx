"use client";
import Link from "next/link";
import { useActionState } from "react";
import { CheckCircle2 } from "lucide-react";
import { applyForAccount, type AdmissionState } from "@/app/actions/admissions";
import { Field, Input, Textarea } from "@/components/ui/field";
import { GoogleButton, GoogleMark } from "@/components/auth/google-button";
import { PasswordInput } from "@/components/auth/password-input";
import { PASSWORD_MAX, PASSWORD_MIN } from "../../../scripts/password-policy.mjs";

/**
 * applicant: a person Google has just verified. They confirm and apply without an email or password.
 * Everyone else applies with an email address and password, or continues with Google when it is available.
 */
export function SignupForm({ applicant, googleAvailable = false, noAccount = false }: {
  applicant?: { fullName: string; email: string };
  googleAvailable?: boolean;
  noAccount?: boolean;
}) {
  const [state, action, pending] = useActionState<AdmissionState, FormData>(
    applyForAccount,
    {},
  );
  if (state.ok)
    return (
      <div
        role="status"
        className="mt-7 rounded-2xl border border-source/20 bg-source/5 p-6"
      >
        <CheckCircle2 className="h-9 w-9 text-source" />
        <h2 className="mt-4 font-serif text-2xl text-navy">
          Application received
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-stone-600">
          {state.message}
        </p>
        <p className="mt-3 text-sm text-stone-600">
          Your application starts at the first level. Contact the course team if
          you need an update.
        </p>
        <Link
          href="/login"
          className="mt-5 inline-flex rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-paper"
        >
          Back to sign in
        </Link>
      </div>
    );
  return (
    <>
      {noAccount ? (
        <p role="status" className="mt-5 rounded-xl border border-gold/40 bg-gold/10 p-3 text-sm leading-relaxed text-navy">
          There is no Purpose Course account for that Google address yet. Apply below and staff will review your application.
        </p>
      ) : null}
      {applicant ? (
        <div className="mt-7 rounded-2xl border border-source/25 bg-source/5 p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-navy/10 bg-white">
              <GoogleMark />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-navy">Confirmed with Google</p>
              <p className="truncate text-sm text-stone-600">{applicant.email}</p>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">
            You don&apos;t need a password. Once staff approve your application, sign in with Google.
          </p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
            <a href="/api/auth/google?intent=apply" className="font-semibold text-navy underline underline-offset-4">
              Choose another Google account
            </a>
            <Link href="/signup?with=email" className="font-semibold text-navy underline underline-offset-4">
              Use email and password instead
            </Link>
          </p>
        </div>
      ) : googleAvailable ? (
        <div className="mt-7">
          <GoogleButton href="/api/auth/google?intent=apply" note="The quickest way to apply. No password needed." divider="No Google account? Use email" />
        </div>
      ) : null}
      <form action={action} className={googleAvailable && !applicant ? "mt-6 space-y-4" : "mt-7 space-y-4"}>
        {applicant ? <input type="hidden" name="method" value="google" /> : null}
        <Field label="Full name" hint={applicant ? "As it should appear on your certificates." : undefined}>
          <Input
            name="fullName"
            required
            minLength={2}
            maxLength={160}
            autoComplete="name"
            placeholder="Your full name"
            defaultValue={applicant?.fullName || undefined}
          />
        </Field>
        {applicant ? null : (
          <>
            <Field label="Email address">
              <Input
                name="email"
                type="email"
                required
                maxLength={255}
                autoComplete="email"
                placeholder="you@example.com"
              />
            </Field>
            <Field label="Password" hint={`At least ${PASSWORD_MIN} characters.`}>
              <PasswordInput
                name="password"
                required
                minLength={PASSWORD_MIN}
                maxLength={PASSWORD_MAX}
                autoComplete="new-password"
              />
            </Field>
            <Field label="Confirm password">
              <PasswordInput
                name="confirmPassword"
                required
                minLength={PASSWORD_MIN}
                maxLength={PASSWORD_MAX}
                autoComplete="new-password"
              />
            </Field>
          </>
        )}
        <Field label="What brings you here?" hint="Optional">
          <Textarea
            name="notes"
            rows={2}
            maxLength={2000}
            placeholder="Share a little about your learning goals."
          />
        </Field>
        <div className="hidden" aria-hidden>
          <label htmlFor="signup-website">Website</label>
          <input
            id="signup-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-stone-600">
          <input
            name="consent"
            type="checkbox"
            required
            className="mt-0.5 h-4 w-4 shrink-0 accent-navy"
          />
          <span>
            I have read the{" "}
            <Link href="/privacy" className="font-semibold text-navy underline">
              privacy notice
            </Link>{" "}
            and agree to the course team reviewing my application.
          </span>
        </label>
        {state.error ? (
          <p
            role="alert"
            className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700"
          >
            {state.error}
          </p>
        ) : null}
        <button
          disabled={pending}
          className="h-12 w-full rounded-full bg-navy text-sm font-semibold text-paper transition hover:bg-navy-700 disabled:opacity-50"
        >
          {pending ? "Submitting application…" : "Apply for a student account"}
        </button>
        <p className="text-center text-xs leading-relaxed text-stone-500">
          Staff approval is required. You can sign in after your application is
          approved.
        </p>
      </form>
    </>
  );
}
