import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The SPURL emblem. Decorative: every use sits beside the written name.
 * `plate` adds the white backing that the emblem's navy strokes need on dark surfaces.
 */
export function BrandLogo({ className, plate = false }: { className?: string; plate?: boolean }) {
  return (
    <span className={cn("flex shrink-0 items-center justify-center", plate && "bg-white p-1", className)}>
      <Image src="/images/spurl-logo.png" alt="" width={64} height={64} loading="eager" className="h-full w-full object-contain" />
    </span>
  );
}
