"use client";

import Image from "next/image";
import { useState } from "react";
import { canResizePhoto } from "@/lib/photos";
import { initials } from "@/lib/utils";

/**
 * A person's photo, or their initials when they have none or it cannot load.
 * Goes inside a positioned (`relative`) medallion, whose shape it takes; the
 * name must be written nearby, so the photo itself is decorative.
 */
export function PersonPhoto({ name, src, size }: { name: string; src?: string | null; size: number }) {
  const [failed, setFailed] = useState<string | null>(null);
  if (!src || failed === src) return <>{initials(name) || "·"}</>;
  return (
    <Image
      src={src}
      alt=""
      width={size}
      height={size}
      unoptimized={!canResizePhoto(src)}
      referrerPolicy="no-referrer"
      onError={() => setFailed(src)}
      className="absolute inset-0 h-full w-full rounded-[inherit] bg-cream object-cover"
    />
  );
}
