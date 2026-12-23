"use client";

import * as React from "react";
import { Calendar, Edit2, Plus, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogBody, DialogFooter } from "@/components/ui/dialog";
import { Chip, type ChipTone } from "@/components/learn/kit";

interface VisionItem {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string;
  category: "career" | "personal" | "impact" | "lifestyle" | "relationships";
  priority?: "high" | "medium" | "low";
  targetDate?: Date;
}

interface VisionBoardProps {
  items: VisionItem[];
  onAdd?: (item: Omit<VisionItem, "id">) => Promise<void>;
  onUpdate?: (id: string, item: Partial<VisionItem>) => Promise<void>;
  onDelete?: (id: string) => Promise<void>;
  editable?: boolean;
  className?: string;
}

/* Index cards pinned to a cork board (lk-cork and lk-pinned in app/learn/learn-kit.css). */
const categoryTones: Record<VisionItem["category"], ChipTone> = {
  career: "teal",
  personal: "purple",
  impact: "green",
  lifestyle: "amber",
  relationships: "rose",
};
const priorityTones: Record<NonNullable<VisionItem["priority"]>, ChipTone> = { high: "rose", medium: "amber", low: "green" };
/** Hand-pinned angles, repeating across the board. */
const TILTS = ["-1.2deg", "0.9deg", "-0.4deg", "1.3deg", "-0.8deg"];

export function VisionBoard({
  items,
  onAdd,
  onUpdate,
  onDelete,
  editable = true,
  className,
}: VisionBoardProps) {
  const [showAddDialog, setShowAddDialog] = React.useState(false);
  const [editingItem, setEditingItem] = React.useState<VisionItem | null>(null);

  return (
    <div className={cn("space-y-5", className)}>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-serif text-[1.35rem] leading-snug text-navy">Vision board</h3>
          <p className="mt-1 text-[14px] text-stone-600">Your goals and aspirations, pinned where you can see them</p>
        </div>

        {editable && (
          <button type="button" onClick={() => setShowAddDialog(true)} className="lk-btn lk-btn-navy">
            <Plus aria-hidden className="h-4 w-4" />
            Add vision
          </button>
        )}
      </div>

      <div className="lk-cork p-4 sm:p-6">
        {items.length > 0 ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {items.map((item, index) => (
                <VisionCard
                  key={item.id}
                  item={item}
                  index={index}
                  editable={editable}
                  onEdit={() => setEditingItem(item)}
                  onDelete={() => onDelete?.(item.id)}
                />
              ))}
            </AnimatePresence>
          </ul>
        ) : (
          <EmptyState onAdd={() => setShowAddDialog(true)} editable={editable} />
        )}
      </div>

      {/* Add/Edit Dialog */}
      <VisionDialog
        open={showAddDialog || editingItem !== null}
        onClose={() => {
          setShowAddDialog(false);
          setEditingItem(null);
        }}
        item={editingItem}
        onSave={async (data) => {
          if (editingItem) {
            await onUpdate?.(editingItem.id, data);
          } else {
            await onAdd?.(data as Omit<VisionItem, "id">);
          }
          setShowAddDialog(false);
          setEditingItem(null);
        }}
      />
    </div>
  );
}

function VisionCard({
  item,
  index,
  editable,
  onEdit,
  onDelete,
}: {
  item: VisionItem;
  index: number;
  editable: boolean;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ delay: index * 0.05, duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* The tilt lives on the card, not the list item, so it survives the entrance animation. */}
      <article className="lk-pinned flex h-full flex-col" style={{ "--lk-tilt": TILTS[index % TILTS.length] } as React.CSSProperties}>
        {item.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.imageUrl} alt={item.title} className="mb-3 aspect-video w-full rounded-[2px] object-cover" />
        ) : null}

        <div className="flex flex-wrap items-center gap-2">
          <Chip tone={categoryTones[item.category]} className="capitalize">
            {item.category}
          </Chip>
          {item.priority ? (
            <Chip tone={priorityTones[item.priority]} className="capitalize">
              {item.priority} priority
            </Chip>
          ) : null}
          {item.targetDate ? (
            <span className="ml-auto inline-flex items-center gap-1 text-[12px] text-stone-600">
              <Calendar aria-hidden className="h-3.5 w-3.5" />
              {new Date(item.targetDate).getFullYear()}
            </span>
          ) : null}
        </div>

        {/* An index card: a red rule under the title, blue lines beneath. */}
        <h4 className="mt-3 border-b border-rose-300 pb-1.5 font-serif text-[1.1rem] leading-snug text-navy">{item.title}</h4>
        {item.description ? <p className="lk-lined mt-1 whitespace-pre-line text-[14px] text-stone-700">{item.description}</p> : null}

        {editable && (
          <div className="mt-auto flex justify-end gap-2 pt-3">
            <button type="button" onClick={onEdit} className="lk-btn lk-btn-paper lk-btn-sm w-9 px-0 pointer-coarse:w-11" aria-label={`Edit ${item.title}`}>
              <Edit2 aria-hidden className="h-4 w-4" />
            </button>
            <button type="button" onClick={onDelete} className="lk-btn lk-btn-paper lk-btn-sm w-9 px-0 text-rose-800 pointer-coarse:w-11" aria-label={`Delete ${item.title}`}>
              <Trash2 aria-hidden className="h-4 w-4" />
            </button>
          </div>
        )}
      </article>
    </motion.li>
  );
}

function EmptyState({ onAdd, editable }: { onAdd: () => void; editable: boolean }) {
  return (
    <div className="flex justify-center py-4">
      <div className="lk-pinned max-w-sm text-center">
        <h4 className="font-serif text-[1.15rem] text-navy">Your vision board is empty</h4>
        <p className="mt-2 text-[14px] leading-relaxed text-stone-600">Add your goals, dreams and aspirations to see your future take shape.</p>
        {editable && (
          <button type="button" onClick={onAdd} className="lk-btn lk-btn-navy mt-5">
            <Plus aria-hidden className="h-4 w-4" />
            Add your first vision
          </button>
        )}
      </div>
    </div>
  );
}

function VisionDialog({
  open,
  onClose,
  item,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  item: VisionItem | null;
  onSave: (data: Partial<VisionItem>) => Promise<void>;
}) {
  const emptyForm: Partial<VisionItem> = { title: "", description: "", category: "personal", priority: "medium" };
  const [formData, setFormData] = React.useState<Partial<VisionItem>>(item ?? emptyForm);

  // Reload the form whenever the dialog opens or switches item. Adjusting state during
  // render (not in an effect) avoids a second, cascading render.
  const [loadedFor, setLoadedFor] = React.useState({ item, open });
  if (loadedFor.item !== item || loadedFor.open !== open) {
    setLoadedFor({ item, open });
    setFormData(item ?? emptyForm);
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent size="lg">
        <DialogHeader>
          <DialogTitle>
            {item ? "Edit Vision" : "Add New Vision"}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit}>
          <DialogBody className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-navy">
                Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-stone-300 px-4 py-2.5 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                placeholder="e.g., Launch my own business"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="mt-1.5 w-full rounded-lg border border-stone-300 px-4 py-2.5 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                placeholder="Describe your vision..."
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-navy">
                  Category *
                </label>
                <select
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as VisionItem["category"] })}
                  className="mt-1.5 w-full rounded-lg border border-stone-300 px-4 py-2.5 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                >
                  <option value="career">Career</option>
                  <option value="personal">Personal</option>
                  <option value="impact">Impact</option>
                  <option value="lifestyle">Lifestyle</option>
                  <option value="relationships">Relationships</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy">
                  Priority *
                </label>
                <select
                  required
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value as VisionItem["priority"] })}
                  className="mt-1.5 w-full rounded-lg border border-stone-300 px-4 py-2.5 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                >
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy">
                Target Year
              </label>
              <input
                type="number"
                min={new Date().getFullYear()}
                max={new Date().getFullYear() + 20}
                value={formData.targetDate ? new Date(formData.targetDate).getFullYear() : ""}
                onChange={(e) => {
                  const year = parseInt(e.target.value);
                  if (year) {
                    setFormData({ ...formData, targetDate: new Date(year, 0, 1) });
                  }
                }}
                className="mt-1.5 w-full rounded-lg border border-stone-300 px-4 py-2.5 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                placeholder={new Date().getFullYear().toString()}
              />
            </div>
          </DialogBody>

          <DialogFooter>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border-2 border-stone-300 px-6 py-2.5 font-semibold text-stone-700 transition-all hover:border-stone-400 hover:bg-stone-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-navy px-6 py-2.5 font-semibold text-white transition-all hover:bg-navy/90"
            >
              {item ? "Save Changes" : "Add Vision"}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
