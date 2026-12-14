"use client";

import { useEffect } from "react";
import { markAppEntry } from "@/lib/nav-history";

// Snapshots history.length once, at app load, so BackLink can tell in-app
// navigation apart from a direct visit. Lives in the root layout and never
// remounts across client route changes, so the snapshot stays honest. Renders
// nothing.
export default function NavigationHistoryProbe() {
  useEffect(() => {
    markAppEntry();
  }, []);
  return null;
}
