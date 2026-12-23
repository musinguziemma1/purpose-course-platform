"use client";

import * as React from "react";
import { Edit2, Save, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useToastActions } from "@/components/ui/toast";
import { Textarea } from "@/components/ui/field";
import { Flourish, WaxSeal } from "@/components/learn/kit";

interface PurposeStatementProps {
  initialStatement?: string;
  onSave?: (statement: string) => Promise<void>;
  editable?: boolean;
  className?: string;
}

export function PurposeStatement({
  initialStatement = "",
  onSave,
  editable = true,
  className,
}: PurposeStatementProps) {
  const [isEditing, setIsEditing] = React.useState(false);
  const [statement, setStatement] = React.useState(initialStatement);
  const [draftStatement, setDraftStatement] = React.useState(initialStatement);
  const [saving, setSaving] = React.useState(false);
  const { success, error } = useToastActions();
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);
  const headingId = React.useId();

  React.useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.select();
    }
  }, [isEditing]);

  const handleSave = async () => {
    if (!onSave) return;
    
    setSaving(true);
    try {
      await onSave(draftStatement);
      setStatement(draftStatement);
      setIsEditing(false);
      success("Purpose statement updated");
    } catch (err) {
      error("Failed to save", "Please try again");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setDraftStatement(statement);
    setIsEditing(false);
  };

  const isEmpty = !statement && !isEditing;

  /* Parchment from the learner kit (lk-certificate in app/learn/learn-kit.css), sealed in wax. */
  return (
    <section aria-labelledby={headingId} className={cn("lk-certificate px-7 py-9 sm:px-14 sm:py-12", className)}>
      <div className="flex flex-col items-center text-center">
        <h3 id={headingId} className="lk-kicker">
          My purpose statement
        </h3>
        <Flourish className="mt-3" />
        <p className="mt-2 text-[13px] text-stone-600">Your unique contribution to the world</p>
      </div>

      {editable && !isEditing ? (
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="lk-btn lk-btn-paper absolute right-6 top-6 w-11 px-0 sm:right-8 sm:top-8"
          aria-label="Edit purpose statement"
        >
          <Edit2 aria-hidden className="h-4 w-4" />
        </button>
      ) : null}

      <div className="relative mt-7">
        <AnimatePresence mode="wait">
          {isEditing ? (
            <motion.div
              key="editing"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mx-auto max-w-3xl space-y-4"
            >
              <Textarea
                ref={textareaRef}
                value={draftStatement}
                onChange={(e) => setDraftStatement(e.target.value)}
                placeholder="I exist to..."
                aria-label="Purpose statement"
                rows={6}
                className="p-4 font-serif text-lg text-navy sm:text-lg"
              />

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button type="button" onClick={handleSave} disabled={saving || !draftStatement.trim()} className="lk-btn lk-btn-navy px-6">
                  <Save aria-hidden className="h-4 w-4" />
                  {saving ? "Saving..." : "Save statement"}
                </button>
                <button type="button" onClick={handleCancel} disabled={saving} className="lk-btn lk-btn-paper px-6">
                  <X aria-hidden className="h-4 w-4" />
                  Cancel
                </button>
              </div>
            </motion.div>
          ) : isEmpty ? (
            <motion.button
              key="empty"
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditing(true)}
              className="lk-well mx-auto flex w-full max-w-xl flex-col items-center px-6 py-10 text-center"
            >
              <span className="lk-coin h-14 w-14">
                <Edit2 aria-hidden className="h-6 w-6" />
              </span>
              <span className="mt-4 font-serif text-xl text-navy">Write your purpose statement</span>
              <span className="mt-2 text-[14px] text-stone-600">Define your unique contribution and calling</span>
            </motion.button>
          ) : (
            <motion.blockquote key="display" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mx-auto max-w-3xl text-center">
              <p className="font-serif text-[1.35rem] leading-relaxed text-navy sm:text-[1.65rem]">
                <span aria-hidden className="text-gold-dark">&ldquo;</span>
                {statement}
                <span aria-hidden className="text-gold-dark">&rdquo;</span>
              </p>
            </motion.blockquote>
          )}
        </AnimatePresence>
      </div>

      {!isEditing && !isEmpty ? <WaxSeal tone="crimson" size={58} className="mx-auto mt-7 block" /> : null}

      {/* Guidelines (shown when empty or editing) */}
      {isEmpty || isEditing ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="lk-well mx-auto mt-6 max-w-3xl space-y-2 p-4 text-left text-[14px] text-stone-700">
          <p className="font-semibold text-navy">Tips for writing your purpose statement:</p>
          <ul className="ml-5 list-disc space-y-1">
            <li>Start with &ldquo;I exist to...&rdquo; or &ldquo;My purpose is to...&rdquo;</li>
            <li>Focus on impact and contribution, not just skills</li>
            <li>Be specific about who you serve and how</li>
            <li>Keep it concise and memorable (2-3 sentences)</li>
          </ul>
        </motion.div>
      ) : null}
    </section>
  );
}
