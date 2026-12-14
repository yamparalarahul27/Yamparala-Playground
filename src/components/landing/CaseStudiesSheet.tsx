"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useState } from "react";
import { CaretRight } from "@/components/icons/CaretRight";
import { linkIconFor } from "../ask-rahul/linkIcons";
import ProtectedLeadershipLink from "../study/ProtectedLeadershipLink";
import BottomSheet from "../ui/BottomSheet";
import StaticImage from "../ui/StaticImage";

export type CaseStudyRow = { href: string; title: string; line: string };

/**
 * The case studies card's link, and on a phone its bottom sheet (Rahul, 5
 * November 2026). With the sheet a visitor sees the four studies and opens
 * one in a tap, without a stop on /case-studies first. Under 640px a tap on
 * the card opens the sheet; from 640px the card goes to /case-studies, as
 * before. Without JavaScript it is a plain link everywhere.
 */
export default function CaseStudiesSheet({
  rows,
  className,
  children,
}: {
  rows: CaseStudyRow[];
  className: string;
  children: ReactNode;
}) {
  const [narrow, setNarrow] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <>
      <Link
        href="/case-studies"
        className={className}
        aria-haspopup={narrow ? "dialog" : undefined}
        onClick={(e) => {
          if (!narrow) return;
          e.preventDefault();
          setOpen(true);
        }}
      >
        {children}
      </Link>

      <BottomSheet open={open} onClose={() => setOpen(false)} label="Case studies">
        <h2 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">Case studies</h2>
        <ProtectedLeadershipLink />
        <ul className="flex flex-col">
          {rows.map((row) => {
            const mark = linkIconFor(row.href);
            return (
              <li key={row.href} className="border-t border-[var(--border-color)] first:border-t-0">
                <Link
                  href={row.href}
                  className="flex min-h-[56px] items-center gap-3 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-[var(--bg-color)] text-[var(--text-secondary)] ring-1 ring-[var(--border-color)]">
                    {"logo" in mark ? (
                      <StaticImage
                        sources={[{ src: mark.logo, width: 96 }]}
                        alt=""
                        width={40}
                        height={40}
                        data-zoom="off"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <mark.Icon size={20} aria-hidden />
                    )}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-[15px] font-semibold text-[var(--text-primary)]">{row.title}</span>
                    <span className="truncate text-[13px] text-[var(--text-secondary)]">{row.line}</span>
                  </span>
                  <CaretRight size={16} aria-hidden className="shrink-0 text-[var(--text-secondary)]" />
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href="/case-studies"
          className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--bg-color)] px-5 text-[14px] font-semibold text-[var(--text-primary)] ring-1 ring-[var(--border-color)] active:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          Open the case studies page
        </Link>
      </BottomSheet>
    </>
  );
}
