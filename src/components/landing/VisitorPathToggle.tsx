"use client";

import { useSyncExternalStore } from "react";
import { DesignerMark, HiringMark } from "@/components/HandDrawnIcons";
import MarkToggle, { type MarkOption } from "@/components/MarkToggle";
import {
  VISITOR_PATHS,
  applyVisitorPath,
  currentVisitorPath,
  onVisitorPathChange,
  saveVisitorChoice,
  type VisitorPath,
} from "../../lib/visitor-path";

const OPTIONS: readonly MarkOption<VisitorPath>[] = [
  { value: "hiring", label: VISITOR_PATHS.hiring.toggleLabel, icon: <HiringMark bare /> },
  { value: "designer", label: VISITOR_PATHS.designer.toggleLabel, icon: <DesignerMark bare /> },
];

/**
 * HIDDEN (3 November 2026): not rendered while the visitor card is an
 * experiment on /experiments. Settings.tsx marks where it went; Rahul brings
 * it back out once the creative side is ready. Do not delete it as unused.
 *
 * Switches who the landing is for: the left half of the pill of marks, beside
 * the theme toggle, in the landing's dock at the bottom centre (Settings.tsx renders both, this half on the landing
 * only). Rahul asked for it on 2 November 2026, in place of the box under the
 * name with its "Change" button and the "Show work for" switch inside
 * Settings; first top left, then joined to the theme on the right.
 *
 * It reads the path off `<html data-visitor>`, the attribute the pre-paint
 * script, the modal and a share link all set, so it always shows the page as
 * it is. On the server, and until hydration, it shows no choice.
 */
export default function VisitorPathToggle() {
  const current = useSyncExternalStore(onVisitorPathChange, currentVisitorPath, () => null);

  function pick(path: VisitorPath) {
    if (path === current) return;
    saveVisitorChoice(path);
    applyVisitorPath(path);
  }

  return <MarkToggle label="Show work for" options={OPTIONS} value={current} onChange={pick} />;
}
