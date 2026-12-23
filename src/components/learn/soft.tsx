import type { CSSProperties, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * Soft-clay (neumorphic) primitives for pages inside an `.nm-canvas`
 * (styles in app/learn/neu-kit.css). Pure markup, so both server pages and
 * client components can render them.
 */

/** Text-safe tones on clay (each at least 4.5:1 on --nm-bg). */
export const SOFT_TONES = {
  navy: "#122a4d",
  bronze: "#6f540b",
  purple: "#6b21a8",
  green: "#166534",
  blue: "#1e40af",
  rose: "#9f1239",
  teal: "#115e59",
  amber: "#92400e",
} as const;

/** Gold for meters and marks that are not text (3.8:1 on --nm-bg). */
export const SOFT_MARK = "#8f6f12";

const clamp = (value: number) => Math.min(100, Math.max(0, Math.round(value)));

/** A groove pressed into the clay with a solid fill. */
export function SoftGroove({ value, label, color, className }: { value: number; label: string; color?: string; className?: string }) {
  const percent = clamp(value);
  return (
    <span
      role="progressbar"
      aria-label={label}
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("nm-groove", className)}
    >
      {percent > 0 ? <span style={{ width: `${percent}%`, ...(color ? ({ "--nm-fill": color } as CSSProperties) : null) }} /> : null}
    </span>
  );
}

/** A raised knob ringed by a progress arc, the percentage set in a dimple at its centre. */
export function SoftRing({ value, label, color, size = 56, stroke = 5 }: { value: number; label: string; color: string; size?: number; stroke?: number }) {
  const percent = clamp(value);
  const radius = size / 2 - stroke / 2 - 3;
  const circumference = 2 * Math.PI * radius;
  const inner = size - stroke * 2 - 12;
  return (
    <span
      role="progressbar"
      aria-label={label}
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      className="nm-knob relative"
      style={{ width: size, height: size }}
    >
      <svg aria-hidden width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(150, 133, 104, 0.24)" strokeWidth={stroke} />
        {percent > 0 ? (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - percent / 100)}
          />
        ) : null}
      </svg>
      <span aria-hidden className="nm-dimple nm-text-ink relative text-[11px] font-semibold tabular-nums" style={{ width: inner, height: inner }}>
        {percent}%
      </span>
    </span>
  );
}

/** A raised statistic card: an icon pressed into a dimple, the value, and an optional meter. */
export function SoftStat({
  icon: Icon,
  label,
  value,
  detail,
  tone = SOFT_TONES.navy,
  meter,
}: {
  icon: LucideIcon;
  label: string;
  value: ReactNode;
  detail?: ReactNode;
  tone?: string;
  meter?: number;
}) {
  return (
    <div className="nm-card flex h-full flex-col p-5 sm:p-6">
      <span className="nm-dimple h-12 w-12">
        <Icon aria-hidden className="h-5 w-5" style={{ color: tone }} />
      </span>
      <p className="nm-text-muted mt-5 text-sm font-medium">{label}</p>
      <p className="mt-1 font-serif text-3xl font-semibold tabular-nums text-navy">{value}</p>
      {detail ? <p className="nm-text-muted mt-1 text-xs">{detail}</p> : null}
      {meter !== undefined ? (
        <div className="mt-auto pt-4">
          <SoftGroove value={meter} label={label} color={tone} />
        </div>
      ) : null}
    </div>
  );
}
