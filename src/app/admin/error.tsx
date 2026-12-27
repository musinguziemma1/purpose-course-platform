"use client";

import { ErrorState, type ErrorPageProps } from "@/components/site/error-state";

export default function AdminError(props: ErrorPageProps) {
  return <ErrorState {...props} homeHref="/admin" homeLabel="Admin workspace" />;
}
