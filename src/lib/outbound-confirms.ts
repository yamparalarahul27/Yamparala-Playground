// =============================================================================
// Outbound-link confirmations
// =============================================================================
// A small registry of external links that should show an interstitial
// "are you sure?" modal before the visitor leaves, with copy tuned to that
// specific link. Everything NOT listed here opens directly — the modal is an
// opt-in per link, not a blanket gate on every outbound click.
//
// The single global <OutboundConfirmGuard> (mounted in the root layout) reads
// this registry, so a flagged link is intercepted wherever it renders —
// landing, /wiki, app pages — without touching each surface. Adding a
// new flagged link is a one-entry change here.

export interface OutboundConfirm {
  /** Modal heading. */
  title: string;
  /** Why the visitor is being warned before they leave. */
  body: string;
  /** Proceed-button label. Defaults to "Open anyway". */
  proceedLabel?: string;
}

interface OutboundConfirmRule {
  /** Matched against the clicked anchor's href. First match wins. */
  match: (href: string) => boolean;
  confirm: OutboundConfirm;
}

// Empty since the Graphics App link came off the site; its domain carried the
// product name. Add an entry here to flag a new link.
const rules: OutboundConfirmRule[] = [];

/** Returns the confirmation config for a flagged href, or null if the link
 *  should open directly. */
export function getOutboundConfirm(href?: string | null): OutboundConfirm | null {
  if (!href) return null;
  const rule = rules.find((r) => r.match(href));
  return rule?.confirm ?? null;
}
