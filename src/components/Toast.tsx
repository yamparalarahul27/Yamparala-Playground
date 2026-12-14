"use client";

import type { ReactNode } from "react";

/**
 * Bottom-centered status toast — one shared look for every transient message.
 * The parent keeps it mounted and toggles `visible`, so both the entry and exit
 * transitions play. Its surface, text, border, and icon follow the active theme.
 *
 * `offsetClassName` moves it up where something already holds the bottom of the
 * screen, such as the landing's Ask bar on desktop. It replaces the default
 * `bottom-*` classes, so pass both breakpoints.
 */
export default function Toast({
  visible,
  icon,
  offsetClassName = "bottom-28 sm:bottom-8",
  children,
}: {
  visible: boolean;
  icon?: ReactNode;
  offsetClassName?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`pointer-events-none fixed inset-x-0 z-[10000] flex justify-center px-4 ${offsetClassName}`}
    >
      <div
        role="status"
        aria-live="polite"
        aria-hidden={!visible}
        data-visible={visible ? "true" : "false"}
        className="flex max-w-[calc(100vw-2rem)] items-center justify-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--surface-color)] px-4 py-2.5 text-center text-sm font-medium text-[var(--text-primary)] shadow-lg motion-safe:transition-[opacity,transform,filter] motion-safe:duration-200 motion-safe:ease-out data-[visible=false]:translate-y-2 data-[visible=false]:scale-[0.96] data-[visible=false]:opacity-0 data-[visible=false]:blur-[2px] data-[visible=true]:translate-y-0 data-[visible=true]:scale-100 data-[visible=true]:opacity-100 data-[visible=true]:blur-0"
      >
        {icon ? (
          <span className="inline-flex shrink-0 text-[var(--accent)]" aria-hidden="true">
            {icon}
          </span>
        ) : null}
        {children}
      </div>
    </div>
  );
}
