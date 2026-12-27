"use client";

import { useEffect } from "react";
import "./globals.css";
import { errorReference, type ErrorPageProps } from "@/components/site/error-state";

/** Replaces the root layout when it fails, so it brings its own document and avoids app components. */
export default function GlobalError({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  const reference = errorReference(error);

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 text-center text-ink antialiased">
        <title>Something went wrong · Purpose Course</title>
        <main role="alert">
          <h1 className="font-serif text-4xl leading-tight text-navy">Purpose Course could not be loaded.</h1>
          <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-stone-700">Something went wrong on our side. Try again in a moment.</p>
          <button type="button" onClick={() => retry()} className="mt-7 inline-flex h-11 items-center rounded-full bg-navy px-6 text-sm font-medium text-paper hover:bg-navy-700">Try again</button>
          {reference ? <p className="mt-6 text-[13px] text-stone-600">Reference: <span className="font-mono">{reference}</span></p> : null}
        </main>
      </body>
    </html>
  );
}
