import Link from "next/link";
import { CaretRight } from "@/components/icons/CaretRight";
import { LockSimple } from "@/components/icons/LockSimple";

export default function ProtectedLeadershipLink() {
  return (
    <Link
      href="/equicom"
      prefetch={false}
      className="flex items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] px-3 py-3 transition-colors hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:px-4"
    >
      <LockSimple size={18} aria-hidden className="shrink-0 text-[var(--text-secondary)]" />
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-semibold">Equicomtech</span>
        <span className="block text-[13px] text-[var(--text-secondary)]">Design leadership · Access required</span>
        <span className="mt-1 block text-[13px] text-[var(--text-secondary)]">I built the design team from zero to four.</span>
      </span>
      <CaretRight size={16} aria-hidden className="shrink-0 text-[var(--text-secondary)]" />
    </Link>
  );
}
