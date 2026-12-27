"use client";

import { useEffect } from "react";
import Link from "next/link";
import { LifeBuoy, RotateCcw } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

export type ErrorPageProps = { error: unknown; retry: () => void };

/** The reference Next.js also writes to the server log, so staff can find the matching entry. */
export function errorReference(error: unknown) {
  const digest = error && typeof error === "object" && "digest" in error ? error.digest : null;
  return typeof digest === "string" && digest ? digest : null;
}

export function ErrorState({ error, retry, homeHref, homeLabel, fullScreen = false }: ErrorPageProps & { homeHref: string; homeLabel: string; fullScreen?: boolean }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  const reference = errorReference(error);

  return (
    <div role="alert" className={`flex flex-col items-center justify-center px-6 py-16 text-center ${fullScreen ? "min-h-screen bg-cream/60" : "min-h-[60vh]"}`}>
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold">
        <LifeBuoy aria-hidden className="h-6 w-6" />
      </span>
      <h1 className="mt-6 max-w-lg font-serif text-4xl leading-tight text-navy">This page could not be loaded.</h1>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-stone-700">
        Something went wrong on our side. Try again in a moment. If it keeps happening, tell the course team
        {reference ? " and include the reference below" : ""}.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-2">
        <Button type="button" onClick={() => retry()}>
          <RotateCcw aria-hidden /> Try again
        </Button>
        <Link href={homeHref} className={buttonVariants({ variant: "outline" })}>{homeLabel}</Link>
        <Link href="/contact" className={buttonVariants({ variant: "outline" })}>Contact the team</Link>
      </div>
      {reference ? <p className="mt-6 text-[13px] text-stone-600">Reference: <span className="font-mono">{reference}</span></p> : null}
    </div>
  );
}
