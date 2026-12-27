"use client";

import { ErrorState, type ErrorPageProps } from "@/components/site/error-state";

export default function MentorError(props: ErrorPageProps) {
  return <ErrorState {...props} homeHref="/mentor" homeLabel="Mentor workspace" />;
}
