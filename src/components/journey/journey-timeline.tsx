"use client";

import * as React from "react";
import { CheckCircle2, Lock } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { SOFT_MARK, SOFT_TONES, SoftRing } from "@/components/learn/soft";

interface JourneyStage {
  id: string;
  name: string;
  question: string;
  color: string;
  icon: React.ReactNode;
  progress: number;
  status: "completed" | "current" | "locked";
  completedModules: number;
  totalModules: number;
  description: string;
}

interface JourneyTimelineProps {
  stages: JourneyStage[];
  currentStageId: string;
  /** When given, each stage becomes a button; otherwise the stages are a plain ordered list. */
  onStageClick?: (stageId: string) => void;
}

/* Soft-clay timeline: render inside an `.nm-canvas` (app/learn/neu-kit.css). */
export function JourneyTimeline({ stages, currentStageId, onStageClick }: JourneyTimelineProps) {
  return (
    <div className="relative">
      {/* Wide screens: one row of five (each card needs ~170px, so not before xl). */}
      <div className="hidden xl:block">
        <HorizontalTimeline stages={stages} currentStageId={currentStageId} onStageClick={onStageClick} />
      </div>

      {/* Narrower screens: a vertical rail */}
      <div className="xl:hidden">
        <VerticalTimeline stages={stages} currentStageId={currentStageId} onStageClick={onStageClick} />
      </div>
    </div>
  );
}

function HorizontalTimeline({ stages, currentStageId, onStageClick }: JourneyTimelineProps) {
  return (
    <div className="py-2">
      {/* The rail: one pebble above each card, joined by a groove. */}
      <div aria-hidden className="relative mb-7">
        <span className="nm-rail absolute inset-x-[10%] top-1/2 h-1.5 -translate-y-1/2" />
        <div className="relative grid grid-cols-5 gap-5">
          {stages.map((stage) => (
            <div key={stage.id} className="flex justify-center">
              <Pebble stage={stage} isActive={stage.id === currentStageId} />
            </div>
          ))}
        </div>
      </div>

      <ol className="grid grid-cols-5 gap-5">
        {stages.map((stage, index) => (
          <motion.li
            key={stage.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07, duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            className="flex"
          >
            <StageCard stage={stage} isActive={stage.id === currentStageId} onClick={onStageClick ? () => onStageClick(stage.id) : undefined} compact />
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

function VerticalTimeline({ stages, currentStageId, onStageClick }: JourneyTimelineProps) {
  return (
    <ol className="relative space-y-6 py-2 pl-12">
      <span aria-hidden className="nm-rail absolute bottom-10 left-[17px] top-10 w-1.5" />

      {stages.map((stage, index) => (
        <motion.li
          key={stage.id}
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.07, duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
          className="relative"
        >
          <span aria-hidden className="absolute -left-12 top-7 flex w-10 justify-center">
            <Pebble stage={stage} isActive={stage.id === currentStageId} />
          </span>
          <StageCard stage={stage} isActive={stage.id === currentStageId} onClick={onStageClick ? () => onStageClick(stage.id) : undefined} />
        </motion.li>
      ))}
    </ol>
  );
}

/** A marker on the rail; the current stage's pebble is ringed in gold. */
function Pebble({ stage, isActive }: { stage: JourneyStage; isActive: boolean }) {
  return (
    <span className={cn("nm-pebble", isActive && "nm-pebble-current")}>
      <span className="nm-dot" style={{ color: stage.color }} />
    </span>
  );
}

interface StageCardProps {
  stage: JourneyStage;
  isActive: boolean;
  onClick?: () => void;
  compact?: boolean;
}

function StageCard({ stage, isActive, onClick, compact = false }: StageCardProps) {
  const isCompleted = stage.status === "completed";
  const isLocked = stage.status === "locked";

  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span className={cn("nm-dimple", compact ? "h-10 w-10" : "h-12 w-12")}>
          {isLocked ? (
            <Lock aria-hidden className="nm-text-muted h-5 w-5" />
          ) : isCompleted ? (
            <CheckCircle2 aria-hidden className="h-5 w-5" style={{ color: SOFT_TONES.green }} />
          ) : (
            <span aria-hidden className="nm-dot h-3 w-3" style={{ color: stage.color }} />
          )}
        </span>
        {!isLocked ? <SoftRing value={stage.progress} label={`${stage.name} progress`} color={stage.color} size={compact ? 50 : 56} /> : null}
      </div>

      <div className="mt-4 space-y-1.5">
        <h3 className={cn("font-serif font-semibold text-navy", compact ? "text-lg" : "text-xl")}>{stage.name}</h3>
        <p className="nm-text-gold text-sm font-medium">{stage.question}</p>
        <p className="text-sm leading-relaxed">{stage.description}</p>
      </div>

      {/* Footer sits at the bottom so the headings line up across the row. */}
      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-4">
        {isActive ? (
          <span className="nm-chip nm-chip-sm">
            <span aria-hidden className="nm-dot h-1.5 w-1.5" style={{ color: SOFT_MARK }} />
            Current focus
          </span>
        ) : null}
        <p className="nm-text-muted text-xs">
          <span className="font-semibold text-navy">{stage.completedModules}</span> of {stage.totalModules} {stage.totalModules === 1 ? "module" : "modules"}
          {isCompleted ? " · complete" : ""}
        </p>
      </div>
    </>
  );

  const surface = cn("nm-card flex w-full flex-col text-left", compact ? "p-4" : "p-5 sm:p-6", isLocked && "opacity-60");

  if (onClick) {
    return (
      <button type="button" onClick={onClick} disabled={isLocked} aria-current={isActive ? "step" : undefined} className={cn(surface, "nm-card-button")}>
        {body}
      </button>
    );
  }
  return (
    <div aria-current={isActive ? "step" : undefined} className={surface}>
      {body}
    </div>
  );
}
