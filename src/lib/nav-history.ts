// Tracks whether the visitor reached the current page via in-app navigation, so
// a back control can return them to wherever they actually came from instead of
// a hardcoded route. We snapshot history.length once per document load (in the
// root layout, before any client navigation can happen). Every same-origin
// client navigation pushes a new entry and grows history.length; if the current
// length exceeds the snapshot, router.back() is guaranteed to land on an in-app
// page. If it does not, the visitor landed here directly (fresh tab, external
// link, hard reload) and a caller should fall back to its curated href.
//
// Module scope is per document, so a full reload re-evaluates this and re-arms
// the snapshot cleanly. It survives client-side route changes, which is exactly
// what we want.

let entryHistoryLength: number | null = null;

export function markAppEntry() {
  if (entryHistoryLength === null && typeof window !== "undefined") {
    entryHistoryLength = window.history.length;
  }
}

export function hasInAppBackTarget(): boolean {
  if (typeof window === "undefined" || entryHistoryLength === null) return false;
  return window.history.length > entryHistoryLength;
}
