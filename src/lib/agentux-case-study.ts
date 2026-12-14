import type { IconName } from "@/lib/icons";
import { agentUxClips } from "@/lib/rahul-index";

export const AGENTUX_PRODUCT_URL =
  "https://agentux.hirahul.xyz/designer?from=portfolio";

/**
 * The hero's metric chips were removed entirely: the three team avatars now sit
 * under the heading and carry the proof better than a release count did. Kept here
 * (unused) only if the numbers are wanted on a deep dive later; delete freely.
 *
 * Counts as of 2026-07-30, from the product's own changelog: 137 releases and 468
 * shipped bullets since 2026-03-18 (was 123 / 435 on 07-27, and "112" before that,
 * which is how quickly a hardcoded count here goes stale). The 971-commit figure is
 * from the 07-27 check and has not been re-verified. "5 capture paths" = Telegram,
 * browser extension, folder drop, iOS Shortcut, agent inbox. Team size is not
 * recorded anywhere in that codebase, so the "3 designers" figure rests on Rahul's
 * own account, not on an artifact.
 *
 * The iteration story now lives at /agentux/decisions, told through the decisions
 * themselves rather than a count. See agentux-decisions.ts.
 */
export const agentUxProof = [
  { value: "3", label: "designers using it daily" },
  { value: "137", label: "documented releases" },
  { value: "5", label: "capture paths" },
] as const;

/**
 * `media` gives each card its own visual so the four are distinguishable at a
 * glance rather than four identical text blocks. Every kind draws on an asset that
 * already exists: brand marks from ToolBadge, a first frame from an existing R2
 * clip, the team portraits, and the architecture layer names.
 */
/* Readonly members throughout: the array below is `as const`. */
export type DeepDiveMedia =
  | {
      kind: "logos";
      logos: readonly { src: string; label: string }[];
      note: string;
    }
  | { kind: "clip"; clipTitle: string }
  | { kind: "team" }
  /** The middle of the architecture page's drawing, at card size (AgentUxIsoThumb). */
  | { kind: "isoScene" }
  /** A single Phosphor mark, resolved through the registry in src/lib/icons.tsx. */
  | { kind: "icon"; icon: IconName };

/**
 * Order here is card order on the hub, and the footer's Next chain follows it too.
 *
 * `index` is NOT that order. It is each dive's own number, matching the hardcoded
 * "Deep dive 03 · Team UX" eyebrow on the page itself, so moving a card up the grid
 * must not renumber anything. (iOS and Decisions never took a number; their pages
 * lead with "Mobile" and "Iteration" instead, and nothing renders this field today.)
 */
export const agentUxDeepDives = [
  {
    href: "/agentux/ai",
    index: "01",
    title: "AI access",
    description:
      "One search core for people and agents, exposed through REST, MCP, and revocable access.",
    accent: "Flagship",
    /**
     * Vendor marks from Wikimedia Commons (Claude CC0, Gemini and OpenAI public
     * domain). Shown as nominative use, i.e. naming the clients that connect, not
     * implying endorsement. The trailing note carries the real claim: the surface
     * is MCP, so the list is illustrative rather than exhaustive.
     */
    media: {
      kind: "logos",
      logos: [
        { src: "/logos/claude.svg", label: "Claude" },
        { src: "/logos/openai.svg", label: "OpenAI, Codex" },
        { src: "/logos/gemini.svg", label: "Gemini" },
      ],
      note: "+ Other",
    },
  },
  {
    href: "/agentux/design",
    index: "02",
    title: "Interaction design",
    description:
      "Motion, sound, haptics, and multilingual details that make a work tool feel considered.",
    media: { kind: "clip", clipTitle: "Thanos Snap, Deleted Comments" },
    /**
     * Kept out of the hub card grid: the shipping-proof carousel further down the
     * page already shows this work, so a card above it was saying it twice. Still
     * in this array because it drives the footer's Next chain, and because the
     * carousel links straight to it. Removing the entry entirely would orphan the
     * page.
     */
    hubCard: false,
  },
  {
    href: "/agentux/ios",
    index: "05",
    title: "iOS app",
    description:
      "A native app on TestFlight, built on iOS 26, that took over from the Shortcut without breaking it.",
    /**
     * The two badges already on the hub's hero, reused rather than redrawn. They
     * are the whole card in miniature: what it is built on, and where it ships.
     */
    media: {
      kind: "logos",
      logos: [
        { src: "/portfolio/AgentUX/iOS26.webp", label: "iOS 26" },
        { src: "/portfolio/AgentUX/Testflight.webp", label: "TestFlight" },
      ],
      note: "V0.1",
    },
  },
  {
    href: "/agentux/mac",
    /* Added 11 December 2026, as the next free number (07 was the Gallery
       Wall). Rahul can change it. */
    index: "08",
    title: "Mac app",
    description:
      "A local-first library with its own desktop UI, built in public: every decision, with the options I did not choose.",
    /** Marked in progress on the page itself; the card stays plain. */
    media: { kind: "icon", icon: "Desktop" },
  },
  {
    href: "/agentux/ux",
    index: "03",
    title: "Team UX",
    description:
      "Turn references into tasks with owners, discussion, and a handoff that keeps the evidence attached.",
    media: { kind: "team" },
  },
  {
    href: "/agentux/architecture",
    index: "04",
    title: "Architecture",
    description:
      "A shared backend that supports web, mobile, Telegram, browser capture, and agent clients.",
    media: { kind: "isoScene" },
  },
  {
    href: "/agentux/decisions",
    /* Off the /agentux rail (Rahul, 17 November 2026), next to the new
       Updates section, "How it keeps improving". The page stays, reachable
       through the footer chain and /sitemap. */
    hubCard: false,
    /**
     * Stays last, and stays the closer: every other dive describes what the system
     * is, and this one is the only page that admits it was argued with. iOS took
     * 05 when it landed.
     */
    index: "06",
    title: "What I changed my mind about",
    /**
     * Short form for the footer's "Next:" link. The full title is a sentence, and
     * as a link label it wrapped to three lines and pushed the footer heading
     * onto two. Cards keep the sentence; the chain link uses this.
     */
    navLabel: "Decisions",
    description:
      "The features I removed, the things that broke and why, and the one rule that never moved.",
    /**
     * A single mark rather than the three words this started as. "Removed / Broke
     * / Held" read as a label set the eye had to parse, next to three cards whose
     * visuals are all glanceable. The counter-clockwise arrow reads as revisiting
     * and undoing a decision, without making the work look like another AI feature.
     */
    media: { kind: "icon", icon: "ArrowCounterClockwise" },
  },
  /* 07, the Gallery Wall, moved to /experiments/gallery-wall on 17 November
     2026: AgentUX grew from a catalogue into a tracker for designers who work
     with AI, so the wall is parked, not shipping. See src/lib/experiments.ts. */
] as const;

/** The subset shown as cards on the hub. Everything else stays reachable through
 *  the footer chain or a direct link from the section that covers it. */
export const agentUxHubDives = agentUxDeepDives.filter(
  (dive) => !("hubCard" in dive && dive.hubCard === false),
);

/** The interaction-design dive, linked from the shipping-proof carousel. */
export const agentUxInteractionDive = agentUxDeepDives.find(
  (dive) => dive.href === "/agentux/design",
)!;

/** Portraits for the Team UX card, mirroring the team in unique-testimonial.tsx. */
export const agentUxTeamAvatars = [
  { name: "Bhumika", src: "/testimonials/Bhumika_UX_Designer.jpeg" },
  { name: "Praveen", src: "/testimonials/Praveen_UI_Designer.jpeg" },
  { name: "Shaina", src: "/testimonials/Shaina_Graphic_Designer.jpg" },
] as const;

export const agentUxClipByTitle = Object.fromEntries(
  agentUxClips.map((clip) => [clip.title, clip]),
);
