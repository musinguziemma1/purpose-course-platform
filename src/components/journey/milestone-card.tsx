"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, Calendar, Clock, Flag, PenLine, Target, UserRound, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { cn, formatDate } from "@/lib/utils";
import { Chip, Coin, Groove, Stamp, type ChipTone } from "@/components/learn/kit";

export interface Milestone {
  id: string;
  title: string;
  description: string;
  type: "assessment" | "course" | "reflection" | "certificate" | "goal" | "profile";
  completedAt: Date | null;
  dueDate?: Date;
  progress?: number;
  relatedContent?: string;
  /** Where to act on an open milestone; shown as a "Start" link until it is completed. */
  href?: string;
}

interface MilestoneCardProps {
  milestone: Milestone;
  index: number;
  variant?: "compact" | "expanded";
}

/* Paper sheets from the learner kit (app/learn/learn-kit.css): a brass coin for open
   work, a green one and a rubber stamp once it is done. */
const typeConfig: Record<Milestone["type"], { icon: LucideIcon; label: string; tone: ChipTone }> = {
  assessment: { icon: Target, label: "Assessment", tone: "purple" },
  course: { icon: BookOpen, label: "Course", tone: "teal" },
  reflection: { icon: PenLine, label: "Reflection", tone: "amber" },
  certificate: { icon: Award, label: "Certificate", tone: "green" },
  goal: { icon: Flag, label: "Goal", tone: "rose" },
  profile: { icon: UserRound, label: "Profile", tone: "gold" },
};

const EASE = [0.23, 1, 0.32, 1] as const;

export function MilestoneCard({ milestone, index, variant = "expanded" }: MilestoneCardProps) {
  const config = typeConfig[milestone.type];
  const Icon = config.icon;
  const isCompleted = milestone.completedAt !== null;

  if (variant === "compact") {
    return (
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.04, duration: 0.3, ease: EASE }}
        className="lk-paper flex items-center gap-3 p-3"
      >
        <Coin tone={isCompleted ? "green" : "brass"} className="h-9 w-9">
          <Icon aria-hidden className="h-4 w-4" />
        </Coin>
        <div className="min-w-0 flex-1">
          <h4 className="truncate text-[14px] font-semibold text-navy">{milestone.title}</h4>
          {milestone.completedAt ? <p className="text-[12px] text-source">Completed {formatDate(milestone.completedAt, "short")}</p> : null}
        </div>
      </motion.div>
    );
  }

  const date = milestone.completedAt ? (
    <span className="inline-flex items-center gap-1.5">
      <Calendar aria-hidden className="h-3.5 w-3.5" />
      Completed {formatDate(milestone.completedAt, "short")}
    </span>
  ) : milestone.dueDate ? (
    <span className="inline-flex items-center gap-1.5">
      <Clock aria-hidden className="h-3.5 w-3.5" />
      Due {formatDate(milestone.dueDate, "short")}
    </span>
  ) : null;
  const action = isCompleted ? (
    <Stamp className="ml-auto">Complete</Stamp>
  ) : milestone.href ? (
    <Link href={milestone.href} className="lk-btn lk-btn-paper lk-btn-sm ml-auto">
      Start <ArrowRight className="h-3.5 w-3.5" aria-hidden />
    </Link>
  ) : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 8) * 0.05, duration: 0.36, ease: EASE }}
      className="lk-paper p-5 sm:p-6"
    >
      <div className="flex items-start gap-4">
        <Coin tone={isCompleted ? "green" : "brass"} className="h-11 w-11">
          <Icon aria-hidden className="h-5 w-5" />
        </Coin>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
            <Chip tone={config.tone}>{config.label}</Chip>
            {milestone.relatedContent ? <span className="lk-kicker">{milestone.relatedContent}</span> : null}
          </div>
          <h3 className="mt-2 font-serif text-[1.15rem] leading-snug text-navy">{milestone.title}</h3>
          <p className="mt-1.5 text-[14px] leading-relaxed text-stone-600">{milestone.description}</p>

          {!isCompleted && milestone.progress !== undefined ? (
            <div className="mt-4 flex max-w-md items-center gap-3">
              <Groove value={milestone.progress} label={`${milestone.title} progress`} index={Math.min(index, 6)} className="flex-1" />
              <span className="w-10 text-right text-[13px] font-semibold tabular-nums text-navy">{milestone.progress}%</span>
            </div>
          ) : null}
        </div>
      </div>

      {date || action ? (
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-dashed border-navy/15 pt-3.5 text-[12px] text-stone-600">
          {date}
          {action}
        </div>
      ) : null}
    </motion.article>
  );
}

interface MilestoneListProps {
  milestones: Milestone[];
  variant?: "compact" | "expanded";
  className?: string;
}

export function MilestoneList({ milestones, variant = "expanded", className }: MilestoneListProps) {
  return (
    <ul className={cn(variant === "compact" ? "space-y-3" : "space-y-4", className)}>
      {milestones.map((milestone, index) => (
        <li key={milestone.id}>
          <MilestoneCard milestone={milestone} index={index} variant={variant} />
        </li>
      ))}
    </ul>
  );
}
