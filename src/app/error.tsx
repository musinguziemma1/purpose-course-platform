"use client";

import { ErrorState, type ErrorPageProps } from "@/components/site/error-state";

export default function RootError(props: ErrorPageProps) {
  return <ErrorState {...props} homeHref="/" homeLabel="Back home" fullScreen />;
}
