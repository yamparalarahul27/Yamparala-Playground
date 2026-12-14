/**
 * Opens the Ask Rahul panel from anywhere without threading state through the
 * tree. The panel is mounted once in the root layout and listens for this
 * event; any button on any page can raise it, optionally with a question to
 * submit or a bank entry to show straight away.
 */

export const ASK_RAHUL_OPEN_EVENT = "ask-rahul:open";

export type AskRahulOpenDetail = {
  /** Submitted as if the visitor typed it. */
  question?: string;
  /** Shown directly from the answer bank, no routing call. */
  answerId?: string;
};

export function openAskRahul(detail: AskRahulOpenDetail = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<AskRahulOpenDetail>(ASK_RAHUL_OPEN_EVENT, { detail }));
}

/**
 * The panel's state, raised whenever it opens or closes, or starts or stops
 * finding an answer, so a page's own entry point can react. Clippy, the
 * paperclip on /interactive, listens while the panel is open and thinks while
 * it is busy (24 November 2026, as Memo until 25 November).
 */
export const ASK_RAHUL_STATE_EVENT = "ask-rahul:state";

export type AskRahulStateDetail = { open: boolean; busy: boolean };

/**
 * Folds the landing's Ask bar back into its button in the dock. The settings
 * menu raises it as it opens (Settings.tsx): both open upward from the same
 * row, and the bar would cover the menu.
 */
export const ASK_RAHUL_FOLD_EVENT = "ask-rahul:fold";

export function foldAskRahulBar() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(ASK_RAHUL_FOLD_EVENT));
}
