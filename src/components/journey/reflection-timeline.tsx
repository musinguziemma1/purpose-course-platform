"use client";

import * as React from "react";
import { ChevronDown, Heart, Lightbulb, MessageCircle, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { cn, formatDate } from "@/lib/utils";
import { PRINCIPLE_INFO } from "@/lib/purpose-journey";
import { Chip } from "@/components/learn/kit";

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

/** Mood marks in inks that hold at least 4.5:1 on the notebook paper. */
const moodIcons = {
  inspired: { icon: Sparkles, className: "text-amber-800" },
  grateful: { icon: Heart, className: "text-rose-800" },
  challenged: { icon: Lightbulb, className: "text-yellow-800" },
  hopeful: { icon: MessageCircle, className: "text-blue-800" },
};

const EASE = [0.23, 1, 0.32, 1] as const;

/** Entries longer than about three ruled lines fold, with a control to read the rest. */
const isLong = (content: string) => content.length > 220 || content.split("\n").length > 3;

/* One ring-bound notebook per month, written on ruled paper (learner kit, app/learn/learn-kit.css). */
export function ReflectionTimeline({ reflections, onReflectionClick }: ReflectionTimelineProps) {
  const uid = React.useId();
  const [openIds, setOpenIds] = React.useState<Set<string>>(() => new Set());

  const groupedByMonth = React.useMemo(() => {
    const grouped: Record<string, Reflection[]> = {};
    reflections.forEach((reflection) => {
      const monthKey = reflection.date.toLocaleDateString("en-US", { year: "numeric", month: "long" });
      (grouped[monthKey] ??= []).push(reflection);
    });
    return Object.entries(grouped);
  }, [reflections]);

  function toggle(reflection: Reflection) {
    setOpenIds((current) => {
      const next = new Set(current);
      if (next.has(reflection.id)) next.delete(reflection.id);
      else next.add(reflection.id);
      return next;
    });
    onReflectionClick?.(reflection);
  }

  if (reflections.length === 0) {
    return (
      <div className="lk-notebook py-6 pr-5 sm:pr-7">
        <h3 className="font-serif text-[1.35rem] text-navy">No reflections yet</h3>
        <p className="lk-lined mt-2 text-[15px] text-stone-600">Start your journey by reflecting on your experiences, insights and growth.</p>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {groupedByMonth.map(([month, monthReflections], monthIndex) => {
        const headingId = `${uid}-month-${monthIndex}`;
        return (
          <section key={month} aria-labelledby={headingId} className="lk-notebook py-6 pr-5 sm:pr-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 id={headingId} className="font-serif text-[1.35rem] text-navy">
                {month}
              </h3>
              <span className="text-[13px] text-stone-600">
                {monthReflections.length} {monthReflections.length === 1 ? "entry" : "entries"}
              </span>
            </div>

            <ol className="mt-4 space-y-7">
              {monthReflections.map((reflection, index) => {
                const principle = reflection.principle ? PRINCIPLE_INFO[reflection.principle] : null;
                const mood = reflection.mood ? moodIcons[reflection.mood] : null;
                const long = isLong(reflection.content);
                const isOpen = openIds.has(reflection.id);
                const bodyId = `${uid}-body-${reflection.id}`;

                return (
                  <motion.li
                    key={reflection.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(monthIndex * 0.08 + index * 0.05, 0.5), duration: 0.34, ease: EASE }}
                  >
                    <article>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                        {principle ? (
                          <Chip>
                            <span aria-hidden className="h-2 w-2 rounded-full" style={{ backgroundColor: principle.color }} />
                            {principle.name}
                          </Chip>
                        ) : null}
                        {mood && reflection.mood ? (
                          <span className="inline-flex items-center gap-1 text-[12px] capitalize text-stone-600">
                            <mood.icon aria-hidden className={cn("h-3.5 w-3.5", mood.className)} />
                            {reflection.mood}
                          </span>
                        ) : null}
                        <time dateTime={reflection.date.toISOString()} className="ml-auto text-[12px] uppercase tracking-[0.1em] text-stone-600">
                          {formatDate(reflection.date, "short")}
                        </time>
                      </div>

                      <h4 className="mt-2 font-serif text-[1.1rem] leading-snug text-navy">{reflection.title}</h4>
                      <p id={bodyId} className={cn("lk-lined mt-1 whitespace-pre-line text-[15px] text-stone-800", long && !isOpen && "line-clamp-3")}>
                        {reflection.content}
                      </p>

                      {reflection.tags && reflection.tags.length > 0 ? (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {reflection.tags.map((tag) => (
                            <Chip key={tag}>#{tag}</Chip>
                          ))}
                        </div>
                      ) : null}

                      {long ? (
                        <button type="button" aria-expanded={isOpen} aria-controls={bodyId} onClick={() => toggle(reflection)} className="lk-link mt-1">
                          {isOpen ? "Show less" : "Read more"}
                          <ChevronDown aria-hidden className={cn("h-3.5 w-3.5 transition-transform duration-200", isOpen && "rotate-180")} />
                        </button>
                      ) : null}
                    </article>
                  </motion.li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
