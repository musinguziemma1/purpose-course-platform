"use client";

import { ErrorState, type ErrorPageProps } from "@/components/site/error-state";

export default function LearnError(props: ErrorPageProps) {
  return <ErrorState {...props} homeHref="/learn" homeLabel="My learning" />;
}
