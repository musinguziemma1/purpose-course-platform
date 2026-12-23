"use client";

import * as React from "react";
import { Plus, X, Edit2, Trash2, Image as ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogBody, DialogFooter } from "@/components/ui/dialog";
import { SOFT_TONES } from "@/components/learn/soft";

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

/* Soft-clay board: render inside an `.nm-canvas` (app/learn/neu-kit.css). Tones are text-safe on clay. */
const categoryTones = {
  career: SOFT_TONES.blue,
  personal: SOFT_TONES.purple,
  impact: SOFT_TONES.green,
  lifestyle: SOFT_TONES.amber,
  relationships: SOFT_TONES.rose,
};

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
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-navy">Vision Board</h3>
          <p className="nm-text-muted mt-1 text-sm">Visualize your goals and aspirations</p>
        </div>

        {editable && (
          <button type="button" onClick={() => setShowAddDialog(true)} className="nm-btn nm-btn-primary">
            <Plus aria-hidden className="h-4 w-4" />
            Add Vision
          </button>
        )}
      </div>

      {/* Vision Items Grid */}
      {items.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
        </div>
      ) : (
        <EmptyState onAdd={() => setShowAddDialog(true)} editable={editable} />
      )}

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
  const tone = categoryTones[item.category];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ delay: index * 0.05, duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
      className="nm-card group relative p-3"
    >
      {/* Image, or a well holding the category mark */}
      {item.imageUrl ? (
        <div className="nm-well relative aspect-video overflow-hidden p-1.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.imageUrl} alt={item.title} className="h-full w-full rounded-[13px] object-cover" />
        </div>
      ) : (
        <div className="nm-well relative flex aspect-video items-center justify-center">
          <span className="nm-knob h-16 w-16">
            <ImageIcon aria-hidden className="h-7 w-7" style={{ color: tone }} />
          </span>
        </div>
      )}

      {/* Priority Badge (only when the item has a priority) */}
      {item.priority ? (
        <div className="absolute left-6 top-6">
          <span
            className={cn(
              "inline-block rounded-full px-2.5 py-1 text-xs font-bold uppercase text-white",
              item.priority === "high" && "bg-red-700",
              item.priority === "medium" && "bg-amber-800",
              item.priority === "low" && "bg-green-800"
            )}
          >
            {item.priority}
          </span>
        </div>
      ) : null}

      {/* Edit/Delete Actions: shown on hover, and whenever one of them has keyboard focus */}
      {editable && (
        <div className="absolute right-6 top-6 flex gap-2 opacity-0 transition-opacity focus-within:opacity-100 group-hover:opacity-100">
          <button type="button" onClick={onEdit} className="nm-btn nm-btn-icon" aria-label="Edit vision">
            <Edit2 aria-hidden className="h-4 w-4" />
          </button>
          <button type="button" onClick={onDelete} className="nm-btn nm-btn-icon" aria-label="Delete vision">
            <Trash2 aria-hidden className="h-4 w-4" style={{ color: SOFT_TONES.rose }} />
          </button>
        </div>
      )}

      {/* Content */}
      <div className="px-2 pb-2 pt-4">
        <div className="mb-2 flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.08em]" style={{ color: tone }}>
            {item.category}
          </span>
          {item.targetDate && (
            <>
              <span aria-hidden className="nm-text-muted">·</span>
              <span className="nm-text-muted text-xs">{new Date(item.targetDate).getFullYear()}</span>
            </>
          )}
        </div>

        <h4 className="font-serif text-lg font-semibold text-navy">{item.title}</h4>

        {item.description && <p className="mt-2 line-clamp-2 text-sm leading-relaxed">{item.description}</p>}
      </div>
    </motion.div>
  );
}

function EmptyState({ onAdd, editable }: { onAdd: () => void; editable: boolean }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="nm-well p-10 text-center sm:p-12">
      <span className="nm-knob mx-auto h-20 w-20">
        <ImageIcon aria-hidden className="nm-text-muted h-9 w-9" />
      </span>
      <h4 className="mt-5 font-serif text-xl font-semibold text-navy">Your Vision Board is Empty</h4>
      <p className="nm-text-muted mt-2 text-sm">Start adding your goals, dreams, and aspirations to visualize your future.</p>
      {editable && (
        <button type="button" onClick={onAdd} className="nm-btn nm-btn-primary mt-6 px-6">
          <Plus aria-hidden className="h-5 w-5" />
          Add Your First Vision
        </button>
      )}
    </motion.div>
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
