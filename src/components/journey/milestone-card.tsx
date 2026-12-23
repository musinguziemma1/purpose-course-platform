"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, CheckCircle2, Clock, Flag, Target, UserRound } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/utils";
import { SOFT_TONES, SoftGroove } from "@/components/learn/soft";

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

/* Soft-clay cards: render inside an `.nm-canvas` (app/learn/neu-kit.css). Tones are text-safe on clay. */
const typeConfig = {
  assessment: { icon: Target, tone: SOFT_TONES.purple },
  course: { icon: CheckCircle2, tone: SOFT_TONES.blue },
  reflection: { icon: Clock, tone: SOFT_TONES.amber },
  certificate: { icon: CheckCircle2, tone: SOFT_TONES.green },
  goal: { icon: Flag, tone: SOFT_TONES.rose },
  profile: { icon: UserRound, tone: SOFT_TONES.teal },
};

const EASE = [0.23, 1, 0.32, 1] as const;

export function MilestoneCard({ milestone, index, variant = "expanded" }: MilestoneCardProps) {
  const config = typeConfig[milestone.type];
  const Icon = isDone(milestone) ? CheckCircle2 : config.icon;
  const tone = isDone(milestone) ? SOFT_TONES.green : config.tone;
  const isCompleted = isDone(milestone);

  if (variant === "compact") {
    return (
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.04, duration: 0.3, ease: EASE }}
        className="nm-card flex items-center gap-3 p-3"
      >
        <span className="nm-dimple h-10 w-10">
          <Icon aria-hidden className="h-5 w-5" style={{ color: tone }} />
        </span>
        <div className="min-w-0 flex-1">
          <h4 className={cn("truncate text-sm font-semibold", isCompleted ? "nm-text-muted line-through" : "text-navy")}>{milestone.title}</h4>
          {milestone.completedAt && (
            <p className="text-xs" style={{ color: SOFT_TONES.green }}>
              Completed {formatDate(milestone.completedAt, "short")}
            </p>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 8) * 0.06, duration: 0.35, ease: EASE }}
      className="nm-card p-5 sm:p-6"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-4">
          <span className="nm-dimple h-12 w-12">
            <Icon aria-hidden className="h-5 w-5" style={{ color: tone }} />
          </span>
          <div className="min-w-0 flex-1 pt-0.5">
            <h3 className={cn("font-serif text-lg font-semibold", isCompleted ? "nm-text-muted line-through" : "text-navy")}>{milestone.title}</h3>
            <p className="nm-text-muted mt-0.5 text-sm capitalize">{milestone.type}</p>
          </div>
        </div>

        {isCompleted && (
          <span className="nm-chip nm-chip-sm shrink-0" style={{ color: SOFT_TONES.green }}>
            <CheckCircle2 aria-hidden className="h-3.5 w-3.5" /> Complete
          </span>
        )}
      </div>

      {/* Description */}
      <p className="mt-4 text-sm leading-relaxed">{milestone.description}</p>

      {/* Progress (if applicable) */}
      {!isCompleted && milestone.progress !== undefined && (
        <div className="mt-4">
          <div className="nm-text-muted flex items-center justify-between text-xs">
            <span>Progress</span>
            <span className="font-semibold text-navy">{milestone.progress}%</span>
          </div>
          <SoftGroove value={milestone.progress} label={`${milestone.title} progress`} color={config.tone} className="mt-2" />
        </div>
      )}

      {/* Footer */}
      <div aria-hidden className="nm-rule mt-5" />
      <div className="nm-text-muted mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
        {milestone.completedAt ? (
          <span className="inline-flex items-center gap-1.5">
            <Calendar aria-hidden className="h-3.5 w-3.5" />
            Completed {formatDate(milestone.completedAt, "short")}
          </span>
        ) : milestone.dueDate ? (
          <span className="inline-flex items-center gap-1.5">
            <Clock aria-hidden className="h-3.5 w-3.5" />
            Due {formatDate(milestone.dueDate, "short")}
          </span>
        ) : null}

        {milestone.relatedContent && <span className="nm-text-gold ml-auto font-medium">{milestone.relatedContent}</span>}
        {!isCompleted && milestone.href ? (
          <Link href={milestone.href} className={cn("nm-btn nm-btn-sm", !milestone.relatedContent && "ml-auto")}>
            Start <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        ) : null}
      </div>
    </motion.div>
  );
}

function isDone(milestone: Milestone) {
  return milestone.completedAt !== null;
}

interface MilestoneListProps {
  milestones: Milestone[];
  variant?: "compact" | "expanded";
  className?: string;
}

export function MilestoneList({ milestones, variant = "expanded", className }: MilestoneListProps) {
  return (
    <ul className={cn(variant === "compact" ? "space-y-3" : "space-y-5", className)}>
      {milestones.map((milestone, index) => (
        <li key={milestone.id}>
          <MilestoneCard milestone={milestone} index={index} variant={variant} />
        </li>
      ))}
    </ul>
  );
}
