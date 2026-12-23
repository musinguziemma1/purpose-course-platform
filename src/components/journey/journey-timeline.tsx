"use client";

import * as React from "react";
import { Check, Lock } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Chip, Groove } from "@/components/learn/kit";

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

const EASE = [0.23, 1, 0.32, 1] as const;

/*
 * The journey as five paper sheets threaded on a brass rail (learner kit,
 * app/learn/learn-kit.css): each stop is a coin, the current one ringed in brass,
 * and each sheet carries a bookmark ribbon in its principle's colour.
 */
export function JourneyTimeline({ stages, currentStageId, onStageClick }: JourneyTimelineProps) {
  return (
    <div className="relative">
      {/* Wide screens: one row of five (each sheet needs ~170px, so not before xl). */}
      <div className="hidden xl:block">
        <HorizontalTimeline stages={stages} currentStageId={currentStageId} onStageClick={onStageClick} />
      </div>

      {/* Narrower screens: the rail runs down the left */}
      <div className="xl:hidden">
        <VerticalTimeline stages={stages} currentStageId={currentStageId} onStageClick={onStageClick} />
      </div>
    </div>
  );
}

function HorizontalTimeline({ stages, currentStageId, onStageClick }: JourneyTimelineProps) {
  return (
    <div className="pt-1">
      {/* The rail: one stop above each sheet. */}
      <div aria-hidden className="relative mb-6">
        <span className="lk-rail absolute inset-x-[10%] top-1/2 h-1.5 -translate-y-1/2" />
        <div className="relative grid grid-cols-5 gap-5">
          {stages.map((stage, index) => (
            <div key={stage.id} className="flex justify-center">
              <Stop stage={stage} index={index} isActive={stage.id === currentStageId} />
            </div>
          ))}
        </div>
      </div>

      <ol className="grid grid-cols-5 gap-5">
        {stages.map((stage, index) => (
          <motion.li
            key={stage.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07, duration: 0.38, ease: EASE }}
            className="flex"
          >
            <StageCard
              stage={stage}
              index={index}
              isActive={stage.id === currentStageId}
              onClick={onStageClick ? () => onStageClick(stage.id) : undefined}
              compact
            />
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

function VerticalTimeline({ stages, currentStageId, onStageClick }: JourneyTimelineProps) {
  return (
    <ol className="relative space-y-5 py-1 pl-14">
      <span aria-hidden className="lk-rail lk-rail-v absolute bottom-10 left-[17px] top-10 w-1.5" />

      {stages.map((stage, index) => (
        <motion.li
          key={stage.id}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.07, duration: 0.38, ease: EASE }}
          className="relative"
        >
          <span aria-hidden className="absolute -left-14 top-5 flex w-10 justify-center">
            <Stop stage={stage} index={index} isActive={stage.id === currentStageId} />
          </span>
          <StageCard stage={stage} index={index} isActive={stage.id === currentStageId} onClick={onStageClick ? () => onStageClick(stage.id) : undefined} />
        </motion.li>
      ))}
    </ol>
  );
}

/** A coin on the rail: green and ticked when complete, brass and ringed for the current focus, paper otherwise. */
function Stop({ stage, index, isActive }: { stage: JourneyStage; index: number; isActive: boolean }) {
  if (stage.status === "completed") {
    return (
      <span className={cn("lk-coin lk-coin-green", isActive && "lk-coin-current")}>
        <Check aria-hidden className="h-4 w-4" strokeWidth={3} />
      </span>
    );
  }
  if (stage.status === "locked") {
    return (
      <span className="lk-coin lk-coin-muted">
        <Lock aria-hidden className="h-4 w-4" />
      </span>
    );
  }
  return <span className={cn("lk-coin", isActive ? "lk-coin-current" : "lk-coin-muted text-navy")}>{index + 1}</span>;
}

interface StageCardProps {
  stage: JourneyStage;
  index: number;
  isActive: boolean;
  onClick?: () => void;
  compact?: boolean;
}

function StageCard({ stage, index, isActive, onClick, compact = false }: StageCardProps) {
  const isCompleted = stage.status === "completed";
  const isLocked = stage.status === "locked";

  const body = (
    <>
      <span aria-hidden className="lk-ribbon" style={{ "--lk-ribbon": stage.color } as React.CSSProperties} />
      <p className="lk-kicker pr-6">Stage {index + 1}</p>
      <h3 className={cn("mt-1.5 font-serif leading-snug text-navy", compact ? "text-[1.15rem]" : "text-[1.25rem]")}>{stage.name}</h3>
      <p className="lk-question mt-1 text-[14px] leading-snug">{stage.question}</p>
      <p className="mt-2.5 text-[14px] leading-relaxed text-stone-600">{stage.description}</p>

      {/* Footer sits at the bottom so the headings line up across the row. */}
      <div className="mt-auto pt-5">
        {!isLocked ? (
          <div className="flex items-center gap-2.5">
            <Groove value={stage.progress} label={`${stage.name} progress`} color={stage.color} index={index} className="flex-1" />
            <span className="w-10 text-right text-[13px] font-semibold tabular-nums text-navy">{stage.progress}%</span>
          </div>
        ) : null}
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
          {isActive ? (
            <Chip tone="gold">Current focus</Chip>
          ) : isCompleted ? (
            <Chip tone="green" icon={Check}>
              Complete
            </Chip>
          ) : null}
          <p className="text-[12px] text-stone-600">
            <span className="font-semibold text-navy">{stage.completedModules}</span> of {stage.totalModules} {stage.totalModules === 1 ? "module" : "modules"}
          </p>
        </div>
      </div>
    </>
  );

  // The current sheet sits on a small stack, so it stands out by more than colour.
  const surface = cn("lk-paper relative flex w-full flex-col text-left", isActive && "lk-stack", compact ? "p-4" : "p-5 sm:p-6", isLocked && "opacity-60");

  if (onClick) {
    return (
      <button type="button" onClick={onClick} disabled={isLocked} aria-current={isActive ? "step" : undefined} className={cn(surface, "lk-lift")}>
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
