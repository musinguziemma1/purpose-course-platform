import Link from "next/link";
import { cn } from "@/lib/utils";

export function learnerRecordHref(profileId: string) {
  return `/mentor/learners/${profileId}`;
}

/**
 * A learner's name that opens their learner record on the mentor desk.
 * Use it only where the list is already limited to learners the viewer may
 * read (learnerReadable); anywhere else the link would lead to "not found".
 */
export function LearnerLink({ id, name, className }: { id: string; name: string; className?: string }) {
  return (
    <Link
      href={learnerRecordHref(id)}
      className={cn("underline decoration-current/40 underline-offset-[3px] transition-colors hover:decoration-current", className)}
    >
      {name}
    </Link>
  );
}
