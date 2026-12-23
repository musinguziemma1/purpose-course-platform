"use client";

import * as React from "react";
import { Calendar, ChevronDown, Heart, Lightbulb, MessageCircle, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/utils";
import { PRINCIPLE_INFO } from "@/lib/purpose-journey";
import { SOFT_TONES } from "@/components/learn/soft";

export interface Reflection {
  id: string;
  date: Date;
  /** Absent when a reflection has not been linked to a principle. */
  principle?: "identity" | "source" | "purpose" | "potential" | "destiny";
  title: string;
  content: string;
  mood?: "inspired" | "grateful" | "challenged" | "hopeful";
  tags?: string[];
}

interface ReflectionTimelineProps {
  reflections: Reflection[];
  onReflectionClick?: (reflection: Reflection) => void;
}

/* Soft-clay timeline: render inside an `.nm-canvas` (app/learn/neu-kit.css). */
/** Marker for a reflection not linked to a principle (stone, decorative). */
const UNASSIGNED_COLOR = "#8a8178";

const moodIcons = {
  inspired: { icon: Sparkles, color: SOFT_TONES.amber },
  grateful: { icon: Heart, color: SOFT_TONES.rose },
  challenged: { icon: Lightbulb, color: SOFT_TONES.bronze },
  hopeful: { icon: MessageCircle, color: SOFT_TONES.blue },
};

const EASE = [0.23, 1, 0.32, 1] as const;

export function ReflectionTimeline({ reflections, onReflectionClick }: ReflectionTimelineProps) {
  const [selectedId, setSelectedId] = React.useState<string | null>(null);

  const groupedByMonth = React.useMemo(() => {
    const grouped: Record<string, Reflection[]> = {};

    reflections.forEach((reflection) => {
      const monthKey = reflection.date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
      });
      if (!grouped[monthKey]) {
        grouped[monthKey] = [];
      }
      grouped[monthKey].push(reflection);
    });

    return grouped;
  }, [reflections]);

  return (
    <div className="relative space-y-12">
      {Object.entries(groupedByMonth).map(([month, monthReflections], monthIndex) => (
        <section key={month} aria-label={month} className="relative">
          {/* Month Header */}
          <div className="nm-sticky sticky top-20 z-10 mb-6 flex items-center gap-3 py-2">
            <span className="nm-dimple h-9 w-9">
              <Calendar aria-hidden className="nm-text-gold h-4 w-4" />
            </span>
            <h3 className="font-serif text-xl font-semibold text-navy">{month}</h3>
            <span aria-hidden className="nm-rule flex-1" />
            <span className="nm-chip nm-chip-sm nm-text-muted">
              {monthReflections.length} {monthReflections.length === 1 ? "reflection" : "reflections"}
            </span>
          </div>

          {/* Reflections */}
          <ol className="relative space-y-6 pl-10">
            {/* The rail the reflections hang from */}
            <span aria-hidden className="nm-rail absolute bottom-4 left-[9px] top-4 w-1.5" />

            {monthReflections.map((reflection, index) => {
              const color = reflection.principle ? PRINCIPLE_INFO[reflection.principle].color : UNASSIGNED_COLOR;
              const isSelected = selectedId === reflection.id;

              return (
                <motion.li
                  key={reflection.id}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: Math.min(monthIndex * 0.08 + index * 0.05, 0.5), duration: 0.35, ease: EASE }}
                  className="relative"
                >
                  {/* Timeline marker */}
                  <span aria-hidden className="nm-pebble absolute -left-10 top-6">
                    <span className="nm-dot" style={{ color }} />
                  </span>

                  {/* Reflection card: pressed in while open */}
                  <button
                    type="button"
                    aria-expanded={isSelected}
                    onClick={() => {
                      setSelectedId(isSelected ? null : reflection.id);
                      onReflectionClick?.(reflection);
                    }}
                    className="nm-card nm-card-button block w-full p-5 text-left"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        {reflection.principle || reflection.mood ? (
                          <div className="mb-2.5 flex items-center gap-2">
                            {reflection.principle ? (
                              <span className="nm-chip nm-chip-sm">
                                <span aria-hidden className="nm-dot h-2 w-2" style={{ color }} />
                                {PRINCIPLE_INFO[reflection.principle].name}
                              </span>
                            ) : null}
                            {reflection.mood ? (
                              <span className="flex items-center gap-1">
                                {React.createElement(moodIcons[reflection.mood].icon, {
                                  className: "h-4 w-4",
                                  style: { color: moodIcons[reflection.mood].color },
                                  "aria-label": reflection.mood,
                                })}
                              </span>
                            ) : null}
                          </div>
                        ) : null}
                        <h4 className="font-serif text-lg font-semibold text-navy">{reflection.title}</h4>
                      </div>
                      <time dateTime={reflection.date.toISOString()} className="nm-text-muted shrink-0 text-xs">
                        {formatDate(reflection.date, "short")}
                      </time>
                    </div>

                    {/* Content Preview */}
                    <p className={cn("mt-3 text-sm leading-relaxed", isSelected ? "" : "line-clamp-2")}>{reflection.content}</p>

                    {/* Tags */}
                    {reflection.tags && reflection.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {reflection.tags.map((tag) => (
                          <span key={tag} className="nm-chip nm-chip-sm nm-text-muted">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Expand indicator */}
                    <span className="nm-text-gold mt-3 inline-flex items-center gap-1.5 text-xs font-semibold">
                      {isSelected ? "Show less" : "Read more"}
                      <ChevronDown aria-hidden className={cn("h-3.5 w-3.5 transition-transform duration-200", isSelected && "rotate-180")} />
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ol>
        </section>
      ))}

      {reflections.length === 0 && (
        <div className="nm-well p-12 text-center">
          <span className="nm-knob mx-auto mb-4 h-14 w-14">
            <MessageCircle aria-hidden className="nm-text-muted h-6 w-6" />
          </span>
          <h3 className="mb-2 font-serif text-xl font-semibold text-navy">No reflections yet</h3>
          <p className="nm-text-muted mx-auto max-w-md text-sm">Start your journey by reflecting on your experiences, insights, and growth.</p>
        </div>
      )}
    </div>
  );
}
