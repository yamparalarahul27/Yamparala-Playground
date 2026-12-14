"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

// The existing Settings instance owns preferences; the phone bar supplies its slot.
// The phone bar's menu also has a slot for the current page's own commands,
// nearest the thumb after let's talk (30 November 2026): a case study puts
// "show all sections" there (docs/yamds/components/AppBar, "a page's own command").
// The slot in the Settings row for Flip to Interactive came out on 12 December
// 2026 with the entry choice (docs/archive/version-choice.md).
const Context = createContext<{
  target: HTMLDivElement | null;
  mount: (target: HTMLDivElement | null) => void;
  pageTarget: HTMLDivElement | null;
  mountPage: (target: HTMLDivElement | null) => void;
} | null>(null);

export function MinimalSettingsProvider({ children }: { children: ReactNode }) {
  const [target, mount] = useState<HTMLDivElement | null>(null);
  const [pageTarget, mountPage] = useState<HTMLDivElement | null>(null);
  const value = useMemo(
    () => ({ target, mount, pageTarget, mountPage }),
    [target, pageTarget],
  );
  return <Context value={value}>{children}</Context>;
}

export function useMinimalSettingsSlot() {
  return useContext(Context);
}
