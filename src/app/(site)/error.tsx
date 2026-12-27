"use client";

import { ErrorState, type ErrorPageProps } from "@/components/site/error-state";

export default function SiteError(props: ErrorPageProps) {
  return <ErrorState {...props} homeHref="/" homeLabel="Back home" />;
}
