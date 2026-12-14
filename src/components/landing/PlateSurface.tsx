import type { ReactNode } from "react";
import { CaretRight } from "@/components/icons/CaretRight";

/** Shared horizontal surface; the caller owns the link or modal trigger.
 *
 *  12px on the left (Rahul, 19 November 2026): with none, the artwork sat 9
 *  to 14px from the edge while the chevron sat about 23px from the other, so
 *  the card looked pushed left. The gaps are 12px until md, so the caption
 *  keeps its room where the cards sit two up on a narrow screen. */
export default function PlateSurface({ top, caption }: { top: ReactNode; caption: ReactNode }) {
  return (
    <span className="flex min-h-28 w-full items-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] py-3 pl-3 pr-5 text-left md:gap-4">
      <span className="block h-22 w-34 shrink-0">{top}</span>
      <span className="min-w-0 flex-1 text-[13px] leading-6 text-[var(--text-secondary)]">{caption}</span>
      <CaretRight size={16} aria-hidden className="shrink-0 text-[var(--text-secondary)]" />
    </span>
  );
}
