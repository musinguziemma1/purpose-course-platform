"use client";

import * as React from "react";
import { Edit2, Save, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useToastActions } from "@/components/ui/toast";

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

  /* Soft-clay panel: render inside an `.nm-canvas` (app/learn/neu-kit.css). */
  return (
    <div className={cn("nm-raised relative p-6 sm:p-8", className)}>
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-navy">My Purpose Statement</h3>
          <p className="nm-text-muted mt-1 text-sm">Your unique contribution to the world</p>
        </div>

        {editable && !isEditing && (
          <button type="button" onClick={() => setIsEditing(true)} className="nm-btn nm-btn-icon" aria-label="Edit purpose statement">
            <Edit2 aria-hidden className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="relative">
        <AnimatePresence mode="wait">
          {isEditing ? (
            <motion.div
              key="editing"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <textarea
                ref={textareaRef}
                value={draftStatement}
                onChange={(e) => setDraftStatement(e.target.value)}
                placeholder="I exist to..."
                aria-label="Purpose statement"
                rows={6}
                className="nm-well w-full resize-y border-0 p-4 font-serif text-lg leading-relaxed text-navy"
              />

              <div className="flex flex-wrap items-center gap-3">
                <button type="button" onClick={handleSave} disabled={saving || !draftStatement.trim()} className="nm-btn nm-btn-primary px-6">
                  <Save aria-hidden className="h-4 w-4" />
                  {saving ? "Saving..." : "Save Statement"}
                </button>

                <button type="button" onClick={handleCancel} disabled={saving} className="nm-btn px-6">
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
              className="nm-well w-full p-10 text-center sm:p-12"
            >
              <span className="nm-knob mx-auto h-16 w-16">
                <Edit2 aria-hidden className="nm-text-gold h-7 w-7" />
              </span>
              <span className="mt-4 block font-serif text-xl font-semibold text-navy">Write Your Purpose Statement</span>
              <span className="nm-text-muted mt-2 block text-sm">Define your unique contribution and calling</span>
            </motion.button>
          ) : (
            <motion.div key="display" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="nm-well relative px-8 py-7 sm:px-12 sm:py-9">
              {/* Quote marks pressed into the well */}
              <span aria-hidden className="nm-text-mark absolute left-4 top-1 font-serif text-6xl leading-none opacity-40 sm:left-5">
                &ldquo;
              </span>
              <span aria-hidden className="nm-text-mark absolute -bottom-3.5 right-4 font-serif text-6xl leading-none opacity-40 sm:right-5">
                &rdquo;
              </span>

              <blockquote className="relative">
                <p className="font-serif text-xl leading-relaxed text-navy sm:text-2xl">{statement}</p>
              </blockquote>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Guidelines (shown when empty or editing) */}
      {(isEmpty || isEditing) && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="nm-well-sm mt-6 space-y-2 p-4 text-sm">
          <p className="font-semibold text-navy">Tips for writing your purpose statement:</p>
          <ul className="ml-5 list-disc space-y-1">
            <li>Start with &ldquo;I exist to...&rdquo; or &ldquo;My purpose is to...&rdquo;</li>
            <li>Focus on impact and contribution, not just skills</li>
            <li>Be specific about who you serve and how</li>
            <li>Keep it concise and memorable (2-3 sentences)</li>
          </ul>
        </motion.div>
      )}
    </div>
  );
}
