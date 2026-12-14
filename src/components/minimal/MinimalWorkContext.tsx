"use client";
import { createContext, useContext, useMemo, useRef, useState, type ReactNode } from "react";
export type WorkViewController = { back: () => void; leave: () => void; isList: () => boolean };
const Context = createContext<{
  listOpen: boolean;
  setListOpen: (open: boolean) => void;
  controllerRef: React.RefObject<WorkViewController | null>;
  scrollRef: React.RefObject<{ tiles: number; list: number; ownsListEntry?: boolean }>;
} | null>(null);
export function MinimalWorkProvider({ children }: { children: ReactNode }) {
  const [listOpen, setListOpen] = useState(false);
  const controllerRef = useRef<WorkViewController | null>(null);
  const scrollRef = useRef<{ tiles: number; list: number; ownsListEntry?: boolean }>({ tiles: 0, list: 0 });
  const value = useMemo(() => ({ listOpen, setListOpen, controllerRef, scrollRef }), [listOpen]);
  return <Context value={value}>{children}</Context>;
}
export function useMinimalWork() { return useContext(Context); }
