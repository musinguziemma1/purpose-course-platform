"use client";
import { useActionState, useRef, useState } from "react";
import {
  editAssignment,
  type AssignmentState,
} from "@/app/actions/assignments";
import { Field, Input, Textarea } from "@/components/ui/field";
import { MediaLibrary } from "@/components/media/media-library";

export type EditableAssignment = {
  id: number;
  version: string;
  title: string;
  brief: string;
  /** ISO time, or null when the assignment has no due date. */
  dueAt: string | null;
  attachment: { id: string; name: string } | null;
  /** Curriculum assignments keep the title and instructions the sync writes. */
  curriculum: boolean;
};

/** The value a datetime-local input needs, in the browser's own time zone. */
function toLocalInput(iso: string | null) {
  if (!iso) return "";
  const date = new Date(iso);
  if (!Number.isFinite(date.getTime())) return "";
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function AssignmentEditor({
  assignment,
}: {
  assignment: EditableAssignment;
}) {
  const [open, setOpen] = useState(false),
    [notice, setNotice] = useState("");
  const [state, action, pending] = useActionState<AssignmentState, FormData>(
    async (previous, form) => {
      const result = await editAssignment(previous, form);
      if (result.ok) {
        setOpen(false);
        setNotice(result.message ?? "Assignment updated.");
      }
      return result;
    },
    {},
  );
  if (!open)
    return (
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => {
            setNotice("");
            setOpen(true);
          }}
          className="rounded-full border border-navy/20 px-4 py-1.5 text-sm font-semibold text-navy transition-colors hover:border-navy/40 hover:bg-navy/5"
        >
          Edit assignment
          <span className="sr-only">: {assignment.title}</span>
        </button>
        {notice ? (
          <p role="status" className="text-sm text-source">
            {notice}
          </p>
        ) : null}
      </div>
    );
  return (
    <EditFields
      assignment={assignment}
      action={action}
      pending={pending}
      error={state.error}
      onCancel={() => setOpen(false)}
    />
  );
}

function EditFields({
  assignment,
  action,
  pending,
  error,
  onCancel,
}: {
  assignment: EditableAssignment;
  action: (form: FormData) => void;
  pending: boolean;
  error?: string;
  onCancel: () => void;
}) {
  // Mounted only after a click, so the browser's time zone is safe to read.
  const [initialDue] = useState(() => toLocalInput(assignment.dueAt));
  const [dueAt, setDueAt] = useState(initialDue),
    [attachment, setAttachment] = useState(assignment.attachment),
    [picking, setPicking] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  // An untouched field sends the stored time back exactly, seconds included.
  const dueValue =
    dueAt === initialDue
      ? (assignment.dueAt ?? "")
      : dueAt && Number.isFinite(new Date(dueAt).getTime())
        ? new Date(dueAt).toISOString()
        : "";
  return (
    <form
      action={action}
      aria-label={`Edit ${assignment.title}`}
      className="mt-3 space-y-4 rounded-xl border border-navy/15 bg-cream/40 p-4"
    >
      <input type="hidden" name="assignmentId" value={assignment.id} />
      <input type="hidden" name="version" value={assignment.version} />
      {assignment.curriculum ? (
        <p className="rounded-lg bg-navy/5 p-3 text-sm leading-relaxed text-stone-700">
          This assignment comes from the programme curriculum. Its title and
          instructions are written in the programme content and refreshed by
          the curriculum sync, so they cannot be changed here. Its due date and
          material are yours to set, and the sync keeps them.
        </p>
      ) : (
        <>
          <Field label="Assignment title">
            <Input
              name="title"
              defaultValue={assignment.title}
              minLength={6}
              maxLength={220}
              required
            />
          </Field>
          <Field label="Instructions" hint="30–10,000 characters">
            <Textarea
              name="brief"
              defaultValue={assignment.brief}
              required
              minLength={30}
              maxLength={10000}
              rows={6}
            />
          </Field>
        </>
      )}
      <div>
        <Field
          label="Due date"
          hint="optional · shown in your device's local time"
        >
          <Input
            type="datetime-local"
            value={dueAt}
            onChange={(event) => setDueAt(event.target.value)}
          />
        </Field>
        {dueAt ? (
          <button
            type="button"
            onClick={() => setDueAt("")}
            className="mt-1 text-sm text-stone-600 underline underline-offset-4"
          >
            Clear the due date
          </button>
        ) : null}
      </div>
      <input name="dueAt" type="hidden" value={dueValue} />
      <input name="attachmentId" type="hidden" value={attachment?.id ?? ""} />
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <button
          type="button"
          onClick={() => {
            setPicking(true);
            dialog.current?.showModal();
          }}
          className="font-semibold text-gold-dark underline underline-offset-4"
        >
          {attachment ? "Replace the material" : "Attach material from the library"}
        </button>
        {attachment ? (
          <>
            <span className="break-all text-stone-600">{attachment.name}</span>
            <button
              type="button"
              onClick={() => setAttachment(null)}
              className="text-stone-500"
            >
              Remove
            </button>
          </>
        ) : (
          <span className="text-xs text-stone-500">optional</span>
        )}
      </div>
      <dialog
        ref={dialog}
        onClose={() => setPicking(false)}
        aria-label="Assignment material"
        className="m-auto max-h-[90dvh] w-[min(58rem,94vw)] overflow-y-auto rounded-2xl bg-paper p-5 shadow-xl backdrop:bg-navy/55"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-serif text-xl text-navy">Choose material</h2>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="rounded-full border border-navy/15 px-3 py-2 text-sm"
          >
            Close
          </button>
        </div>
        {picking ? (
          <MediaLibrary
            onSelect={(asset) => {
              setAttachment({ id: asset.id, name: asset.name });
              dialog.current?.close();
            }}
          />
        ) : null}
      </dialog>
      <label className="flex items-start gap-2.5 text-sm text-stone-700">
        <input
          type="checkbox"
          name="notify"
          defaultChecked
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-navy/30"
        />
        <span>Tell this assignment&apos;s learners what changed</span>
      </label>
      {error ? (
        <p
          role="alert"
          className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700"
        >
          {error}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-3">
        <button
          disabled={pending}
          className="rounded-full bg-navy px-5 py-2 text-sm font-semibold text-paper disabled:opacity-50"
        >
          {pending ? "Saving…" : "Save changes"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={pending}
          className="rounded-full border border-navy/20 px-5 py-2 text-sm font-semibold text-navy disabled:opacity-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
