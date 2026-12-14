import type { IconName } from "./icons";

export interface IndexProjectDetailItem {
  label: string;
  description: string;
}

export interface IndexProjectDetailSection {
  heading: string;
  /** Optional Phosphor icon keyword shown next to the heading. */
  headingIcon?: IconName;
  items: IndexProjectDetailItem[];
}

export interface IndexProjectDetailStory {
  heading: string;
  paragraphs: string[];
}

export interface IndexProjectDetails {
  description: string;
  positioning?: string;
  story?: IndexProjectDetailStory;
  links?: { label: string; href: string }[];
  sections?: IndexProjectDetailSection[];
}

export interface IndexProject {
  year: string;
  title: string;
  /** Optional Phosphor icon keyword shown before the title (e.g. "Trophy"). */
  titleIcon?: IconName;
  /** Icon keyword rendered in the list's left gutter (replaces the year column). */
  icon?: IconName;
  /** Project logo (public path) rendered in the gutter instead of `icon`. */
  logo?: string;
  /** Renders a small "New" pill after the title. Flip on when something ships. */
  isNew?: boolean;
  accent: string;
  href?: string;
  details?: IndexProjectDetails;
}

export const homeTabTitles = [
  "Rahul 🖋️ Senior Product Designer",
  "Rahul 🧑‍💻 Senior Product Designer",
] as const;

/* The role in parts, so the landing can bold the level and the field and put
   its US and Indian flags in front of the field (Rahul, 19 November 2026). "Fintech"
   names Rahul's own field; it is "fintech" rather than "financial" because
   that is the word on the roles he is applying for. */
const ROLE = { level: "Senior", title: "Product Designer", field: "fintech", noun: "products" } as const;

export const rahulProfile = {
  name: "Yamparala Rahul",
  role: `${ROLE.level} ${ROLE.title} for ${ROLE.field} ${ROLE.noun}`,
  roleParts: ROLE,
  headline:
    "Senior Product Designer for fintech products and Design Lead at Equicomtech.",
  bio: [
    "Based in Bangalore, India, with 6 years of experience in design and engineering.",
    /* Current role and earlier work introduce the career stamps. */
    "Currently at Equicomtech. Before that, he revamped the Pubkey UI on Solana. He is an IslandDAO member, a SuperTeam India contributor, a Greed Academy graduate, and certified by Google and IBM.",
  ],
  handle: "@yamparalarahul1",
  email: "rahulvignanwork@gmail.com",
} as const;

export type VideoCategory = "Builds" | "Product Analysis" | "Lessons" | "AgentUX";

export interface VideoEpisode {
  label: string;
  youtubeId: string;
}

export interface IndexVideo {
  title: string;
  description: string;
  category: VideoCategory;
  year: string;
  accent?: string;
  /** Optional Phosphor icon keyword shown before the accent text (e.g. "Trophy"). */
  accentIcon?: IconName;
  /** YouTube ID — used when the canonical home of the clip is YouTube. */
  youtubeId?: string;
  /**
   * Direct R2 URL — used for self-hosted clips that have no YouTube counterpart
   * (e.g. AgentUX walkthroughs). When set, the player renders an HTML5 video
   * via R2VideoPlayer instead of an embedded YouTube iframe.
   */
  r2Url?: string;
  /**
   * Native "W / H" of an r2Url clip. R2VideoPlayer locks a 16:9 outer frame and
   * needs this to centre the real player at its own aspect, filling the leftover
   * letter/pillarbox with the blurred copy. Omit it and a portrait clip renders
   * stretched or badly boxed.
   */
  aspectRatio?: string;
  /**
   * The clip's first five seconds as a short, silent MP4 on R2, which loops
   * behind the /videos panel while the clip is selected (Rahul, 18 November
   * 2026). Only for YouTube clips: an `r2Url` clip loops its own file. A
   * YouTube embed cannot do this job, because for its first few seconds it
   * draws its title bar, a pause badge, captions and "More videos" over the
   * frame, and nothing outside its iframe can hide them. Without one the panel
   * shows the poster.
   */
  previewUrl?: string;
  episodes?: VideoEpisode[];
}

/**
 * A clip's key in the /videos URL: its title, lowercased, with every run of
 * other characters as one hyphen. "Yo-Yo Test App" is `yo-yo-test-app`, so the
 * link `/videos?v=yo-yo-test-app` opens on that clip. Titles are unique in the
 * library; a renamed clip changes its key, and an old link then opens on the
 * default clip instead of failing.
 */
export function videoSlug(video: Pick<IndexVideo, "title">): string {
  return video.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Self-hosted AgentUX walkthroughs — single source of truth for both the
 * AgentUX case-study page and the /videos library. Appended to `indexVideos`
 * below as category "AgentUX" by `agentUxLibraryEntries`, so a clip added here
 * shows up in the library even when no case-study page references it. */
export type AgentUxClip = {
  title: string;
  description: string;
  r2Url: string;
  /** Native "W / H" of the source video — used by the player to letter/pillarbox
   * inside its fixed 16:9 frame, matching the old exchange pages walkthroughs treatment. */
  aspectRatio?: string;
  /**
   * Seconds into the clip to freeze for the preview card, when 0.5s is not
   * representative. The orb clip opens on the landing page, which is already its own
   * clip in the same rail, so at the default both cards showed the same frame.
   */
  posterTime?: number;
  /**
   * Work this clip builds on. Lives on the clip rather than in a page's prose so the
   * attribution travels with it: this data feeds the carousel on /agentux/design and
   * the library on /agentux, and a credit written into one page's copy would be
   * missing from the other.
   */
  credit?: {
    name: string;
    links: readonly { label: string; href: string }[];
  };
};

export const agentUxClips: AgentUxClip[] = [
  {
    title: "Orb Loading, Falling Grid",
    description:
      "The catalogue's loading state: a particle orb over \"Matching filters...\", then the grid falls into place behind it.",
    r2Url: "https://media.hirahul.xyz/agentux/60fps/Orb%20%2B%20Falling%20V2.mp4",
    aspectRatio: "2872 / 1616",
    // Opens on the landing page, which "New Landing Page" already covers. 3s is where
    // the orb is on screen, so the card shows what the clip is actually about.
    posterTime: 3,
    credit: {
      name: "Orb by Jakub Antalik",
      links: [
        { label: "orbs.jakubantalik.com", href: "https://orbs.jakubantalik.com" },
        { label: "@Jakubantalik", href: "https://x.com/Jakubantalik" },
      ],
    },
  },
  {
    title: "New Landing Page",
    description: "The new AgentUX landing, the entry point into the catalogue.",
    r2Url: "https://media.hirahul.xyz/agentux/60fps/New%20Landing.mp4",
    aspectRatio: "3020 / 1618",
  },
  {
    title: "Authentication Screen",
    description: "AgentUX login / sign-up flow, modeled on Uniswap's auth pattern.",
    r2Url: "https://media.hirahul.xyz/agentux/60fps/Auth%20Uniswap.mp4",
    aspectRatio: "2660 / 1550",
  },
  {
    title: "Welcome New Users",
    description: "Welcome flow shown to new AgentUX users on first visit.",
    r2Url: "https://media.hirahul.xyz/agentux/60fps/Welcome.mp4",
    aspectRatio: "1418 / 1064",
  },
  {
    title: "Catalogue Fall Animation",
    description:
      "Components falling into the catalogue on load: the cascade that opens AgentUX.",
    r2Url: "https://media.hirahul.xyz/agentux/60fps/Fall%20Animation%20when%20Loading%20V1.mp4",
    aspectRatio: "3012 / 1608",
  },
  {
    title: "Quick Access Filter Strips",
    description:
      "Horizontal filter strips for quick navigation between flow groups in the catalogue.",
    r2Url: "https://media.hirahul.xyz/agentux/60fps/Flows%20as%20Strip.mp4",
    aspectRatio: "2974 / 812",
  },
  {
    title: "New Tabs UI",
    description:
      "The catalogue's new tab bar, sitting above the grid of captured screens.",
    r2Url: "https://media.hirahul.xyz/agentux/60fps/NewTabsUI.mp4",
    aspectRatio: "3024 / 1620",
  },
  {
    title: "Gallery Wall",
    /* Renamed twice: "Infinite Canvas", then "Infinite Gallery", now this. The
       r2Url keeps the original filename throughout because it is a stored object
       rather than a label, and renaming it would break the link for no
       reader-visible gain. */
    description: "A picked selection of the catalogue, laid out to be scanned rather than searched.",
    r2Url: "https://media.hirahul.xyz/agentux/60fps/Infinite%20Canvas.mp4",
    aspectRatio: "2992 / 1596",
  },
  {
    title: "Dock: Hover",
    description: "AgentUX bottom dock, hover state and reveal.",
    r2Url: "https://media.hirahul.xyz/agentux/60fps/Dock.mp4",
    aspectRatio: "2996 / 458",
  },
  {
    title: "Dock: Click",
    description: "AgentUX bottom dock with click interaction.",
    r2Url: "https://media.hirahul.xyz/agentux/60fps/Dock%20with%20Click.mp4",
    aspectRatio: "1556 / 758",
  },
  {
    title: "Keyboard Functions for Actions",
    description:
      "Keyboard shortcuts in AgentUX: C to crop, and other quick keys for catalogue actions.",
    r2Url: "https://media.hirahul.xyz/agentux/60fps/C%20Crop%20Keyboard.mp4",
    aspectRatio: "2998 / 1508",
  },
  {
    title: "Keyboard Sound",
    description: "Subtle keyboard sound feedback when typing in AgentUX.",
    r2Url: "https://media.hirahul.xyz/agentux/60fps/Keyboard%2C%20Sound%20On.mp4",
    aspectRatio: "2986 / 1658",
  },
  {
    title: "Save Animation",
    description:
      "Save action animation: visual confirmation when a screen is added to the catalogue.",
    r2Url: "https://media.hirahul.xyz/agentux/60fps/Sav%20Annimation%202.0.mp4",
    aspectRatio: "1460 / 1608",
  },
  {
    title: "Delete Animation",
    description: "Trash / delete animation: visual feedback when removing a screen.",
    r2Url: "https://media.hirahul.xyz/agentux/60fps/Trash%20Delete.mp4",
    aspectRatio: "1460 / 1608",
  },
  {
    title: "Thanos Snap, Deleted Comments",
    description:
      "Deleted comments disintegrate Thanos-snap style instead of just disappearing. A bit of theatre on a destructive action, closure for the writer, breadcrumb for the reader that something used to be there.",
    r2Url: "https://media.hirahul.xyz/agentux/60fps/Thanos%20Snap.mp4",
    aspectRatio: "750 / 1130",
  },
  {
    title: "404 Page",
    description: "AgentUX 404: what shows up when you hit a missing route.",
    r2Url: "https://media.hirahul.xyz/agentux/60fps/404%20Aj.mp4",
    aspectRatio: "1680 / 1464",
  },
];

/**
 * Every AgentUX walkthrough, as library entries. The case-study pages cherry-pick
 * clips by title, so without this the ones no page happens to reference (the
 * authentication screen, the catalogue fall, the 404) existed in the data and
 * appeared nowhere on the site. The "AgentUX" video category was declared and
 * permanently empty.
 */
const agentUxLibraryEntries: IndexVideo[] = agentUxClips.map((clip) => ({
  title: clip.title,
  description: clip.description,
  category: "AgentUX",
  year: "2026",
  accent: "AgentUX",
  r2Url: clip.r2Url,
  aspectRatio: clip.aspectRatio,
}));

const baseIndexVideos: IndexVideo[] = [
  /* Three on the main channel, added 18 November 2026, newest first. Each
     description is the video's own on YouTube, cut down. The two System
     design videos also play on /agentux/architecture. */
  {
    title: "How I Build Apps with AI: My Stack & Workflow",
    description:
      "An old friend asked what stack I use and how I build apps with AI. My answer, on a real YamDrive onboarding problem: Codex for iteration, Claude for building, HTML for interactive prototypes, React Native with Expo, and Supabase.",
    category: "Lessons",
    year: "2026",
    accent: "AI workflow",
    youtubeId: "ycu7hHKoQ3s",
  },
  {
    title: "System Design for Designers: A Telegram Bot (Part 2)",
    description:
      "I built a Telegram bot to collect UI references for AgentUX. I draw how references get captured, checked and organised, and how Claude and Codex reach them through MCP.",
    category: "Builds",
    year: "2026",
    accent: "System design",
    youtubeId: "7xo3gkYr2AU",
  },
  {
    title: "System Design for Designers: My Own Mobbin (Part 1)",
    description:
      "AgentUX is my own Mobbin. It started as a flow builder and became my team's reference app. I draw its system design part by part, from media and users to why I stopped the flow builder.",
    category: "Builds",
    year: "2026",
    accent: "System design",
    youtubeId: "_Cjw4QrqSzI",
  },
  {
    title: "YamDrive: 3 App Store Review Lessons",
    description:
      "What App Store review checked on my first iOS app, YamDrive, and what I had to fix: own every asset, let people delete their account and data, and test large text and contrast.",
    category: "Lessons",
    year: "2026",
    accent: "App Store",
    youtubeId: "G3xJdH6XPDE",
  },
  /* On the main channel (4 November 2026); the description is the video's
     own, cut down. The /yamdrive Design System tab plays it too. */
  {
    title: "YamDrive: Design System in HTML",
    description:
      "My design system for YamDrive is HTML, not Figma, so it stays in sync with the code: colour tokens with contrast rules, every state of each element, screens at bigger text sizes, and a ride I can play.",
    category: "Builds",
    year: "2026",
    accent: "Design system",
    youtubeId: "zEgJ6VZ72TU",
  },
  {
    title: "Deriverse: Analytics Layer",
    description:
      "Built an analytics layer for Deriverse, a Solana DEX, for a Superteam bounty. Won 200 USDC.",
    category: "Builds",
    year: "2024",
    accent: "200 USDC",
    accentIcon: "Trophy",
    youtubeId: "odKifzz8NbI",
  },
  {
    title: "Order Matching Engine in Rust",
    description:
      "Order matching engine written in Rust (first time touching the language) using Cursor. Logic and architecture mine, with a visual layer for devs to understand the internals.",
    category: "Builds",
    year: "2025",
    accent: "Rust · Cursor",
    youtubeId: "dBYo17Dq6Pg",
  },
  {
    title: "Fintech Dashboard",
    description: "Designing an AI-powered fintech dashboard.",
    category: "Builds",
    year: "2025",
    accent: "Design",
    youtubeId: "-fTaHwBDixY",
  },
  {
    title: "Website with WhatsApp",
    description:
      "A 2-day sprint with two friends, building a way to create a website using WhatsApp alone.",
    category: "Builds",
    year: "2025",
    accent: "2-day sprint",
    youtubeId: "fFFsqD3Rhso",
  },
  {
    title: "Trepa: Landing Page",
    description: "Landing page designed for the Trepa bounty. Won 3rd place, 100 USDC.",
    category: "Builds",
    year: "2024",
    accent: "100 USDC",
    accentIcon: "Medal",
    youtubeId: "ck5hiZ2HH2o",
  },
  {
    title: "Robinhood: UX Tear-down",
    description:
      "A 3-part series on why Robinhood is exceptional in fintech UX: what works, why, and what to steal.",
    category: "Product Analysis",
    year: "2024",
    accent: "3 parts",
    episodes: [
      { label: "Part 1", youtubeId: "6O_q03-c8Bw" },
      { label: "Part 2", youtubeId: "IWB5KPJt6lk" },
      { label: "Part 3", youtubeId: "a3zPmtwnr_8" },
    ],
  },
  {
    title: "7 Finance Mistakes",
    description: "Lessons from my own finance journey: seven mistakes I made and what I learned.",
    category: "Lessons",
    year: "2024",
    accent: "Personal",
    youtubeId: "8-wFapGhgK8",
  },
  {
    title: "What is Staking?",
    description: "An explainer on staking, featuring MagicEden.",
    category: "Lessons",
    year: "2024",
    accent: "Explainer",
    youtubeId: "fAkzDq6mApU",
  },

  // Builds
  {
    title: "Testing MagicPatterns",
    description: "Hands-on test drive of MagicPatterns and what it can/can't do for design.",
    category: "Builds",
    year: "2024",
    accent: "Tool review",
    youtubeId: "ODUJtKBwiVk",
  },
  {
    title: "KridaFans: Football Fantasy",
    description:
      "Designing a football fantasy product end-to-end: payment option flow and a simple navigation pattern.",
    category: "Builds",
    year: "2024",
    accent: "2 parts",
    episodes: [
      { label: "Payment", youtubeId: "o50piSFVyt0" },
      { label: "Navigation", youtubeId: "VWQu6j72frQ" },
    ],
  },
  {
    title: "Paywall: Mobile Screens",
    description: "Designing paywall screens for mobile.",
    category: "Builds",
    year: "2024",
    accent: "Mobile",
    youtubeId: "nR8DkS0lUfQ",
  },
  {
    title: "Synclo: Doctor App Demo",
    description: "Demo walkthrough of Synclo's app for doctors.",
    category: "Builds",
    year: "2023",
    accent: "Healthcare",
    youtubeId: "1NQ1LtteJfA",
  },
  {
    title: "Content SaaS App",
    description: "Designing a content-focused SaaS app.",
    category: "Builds",
    year: "2024",
    accent: "SaaS",
    youtubeId: "kFh19csD95Q",
  },
  {
    title: "MidShift",
    description: "MidShift product design walkthrough.",
    category: "Builds",
    year: "2024",
    accent: "Product",
    youtubeId: "x089E15lVzM",
  },
  {
    title: "Yo-Yo Test App",
    description: "Designing a Yo-Yo test app.",
    category: "Builds",
    year: "2024",
    accent: "Mobile",
    youtubeId: "6pJhMrwxX5c",
  },
  {
    title: "Freight App",
    description: "Designing a freight app.",
    category: "Builds",
    year: "2024",
    accent: "Logistics",
    youtubeId: "y_ZLxMBatwI",
  },
  {
    title: "Anime Page Design",
    description: "Designing an anime-themed page.",
    category: "Builds",
    year: "2024",
    accent: "Visual",
    youtubeId: "tU4fcU63is8",
  },
  {
    title: "Checkout Screen Design",
    description: "Designing a checkout flow. Two-part walkthrough.",
    category: "Builds",
    year: "2024",
    accent: "2 parts",
    episodes: [
      { label: "Part 1", youtubeId: "wNN-U3OlCkk" },
      { label: "Part 2", youtubeId: "XfK_pzY8Odk" },
    ],
  },
  {
    title: "Stunning Globe Card Design",
    description: "Designing a striking globe card UI.",
    category: "Builds",
    year: "2024",
    accent: "Visual",
    youtubeId: "pUC9UxiKZj8",
  },
  {
    title: "CryptoPool App",
    description: "Designing CryptoPool, a crypto pooling app.",
    category: "Builds",
    year: "2024",
    accent: "Web3",
    youtubeId: "S79uKH_-z-s",
  },

  // Product Analysis
  {
    title: "Password Creation: B2B Study",
    description:
      "A deep study on how password creation impacts B2B products: friction, security, and trust.",
    category: "Product Analysis",
    year: "2023",
    accent: "Study",
    youtubeId: "U1cWdVD_GWk",
  },
  {
    title: "Healthcare Product: User Journey",
    description: "Mapping the product user journey of a Healthcare product.",
    category: "Product Analysis",
    year: "2023",
    accent: "Healthcare",
    youtubeId: "0gLdmk16ou0",
  },
  {
    title: "Family Wallet: Study",
    description: "A study on the family wallet product space.",
    category: "Product Analysis",
    year: "2024",
    accent: "Fintech",
    youtubeId: "eUlojMVdp9A",
  },
  {
    title: "BMW: Panoramic iDrive",
    description: "Explaining the innovation behind BMW's Panoramic iDrive.",
    category: "Product Analysis",
    year: "2024",
    accent: "Automotive",
    youtubeId: "nR8DkS0lUfQ",
  },
  {
    title: "NothingOS: Design Series",
    description: "A six-part series on how NothingOS was designed.",
    category: "Product Analysis",
    year: "2024",
    accent: "6 parts",
    episodes: [
      { label: "Part 1", youtubeId: "5ltbMlB6Ql0" },
      { label: "Part 2", youtubeId: "kImn2jIaD5s" },
      { label: "Part 3", youtubeId: "oRDjnQbPb-4" },
      { label: "Part 4", youtubeId: "CeKTkw24-7M" },
      { label: "Part 5", youtubeId: "VBodNMjLv8Y" },
      { label: "Part 6", youtubeId: "vmFHImA7fD0" },
    ],
  },
  {
    title: "Huly: Craftful Design",
    description: "Breaking down what makes Huly's design feel craftful.",
    category: "Product Analysis",
    year: "2024",
    accent: "Tear-down",
    youtubeId: "mYsuk7JYmYY",
  },
  {
    title: "Ethan Chng: Portfolio Review",
    description: "Reviewing Ethan Chng's portfolio.",
    category: "Product Analysis",
    year: "2024",
    accent: "Portfolio",
    youtubeId: "QPidv60WNaQ",
  },
  {
    title: "Vipin Ragi: Portfolio Review",
    description: "Reviewing Vipin Ragi's portfolio.",
    category: "Product Analysis",
    year: "2024",
    accent: "Portfolio",
    youtubeId: "bwbIrvaVMYQ",
  },

  // Lessons
  {
    title: "Customer Churn",
    description: "What customer churn really means and how to think about it.",
    category: "Lessons",
    year: "2024",
    accent: "Concept",
    youtubeId: "FiJ0e56O3Uw",
  },
  {
    title: "CASTLE Framework",
    description: "A walkthrough of the CASTLE framework.",
    category: "Lessons",
    year: "2024",
    accent: "Framework",
    youtubeId: "7vwEtKudcDQ",
  },
  {
    title: "Design Job Market 2024",
    description: "The state of the design job market in 2024.",
    category: "Lessons",
    year: "2024",
    accent: "Career",
    youtubeId: "Zx_tBKtNcpk",
  },
  {
    title: "Portfolio Framework",
    description: "A framework for building a strong design portfolio.",
    category: "Lessons",
    year: "2024",
    accent: "Career",
    youtubeId: "IwjrOVYixec",
  },
  {
    title: "Salary for Designers",
    description: "Talking honestly about designer salaries.",
    category: "Lessons",
    year: "2024",
    accent: "Career",
    youtubeId: "9YqIHzO8PaY",
  },
  {
    title: "Design Framework",
    description: "A framework I use when approaching design problems.",
    category: "Lessons",
    year: "2024",
    accent: "Framework",
    youtubeId: "p8nY0DdT4_8",
  },
  {
    title: "Design Process",
    description: "How I run my design process.",
    category: "Lessons",
    year: "2024",
    accent: "Process",
    youtubeId: "U02lM2dALok",
  },
  {
    title: "Choosing the Right Chart",
    description: "Picking the right chart for your data.",
    category: "Lessons",
    year: "2024",
    accent: "Data viz",
    youtubeId: "-4OWeeuDEVs",
  },
  {
    title: "Elevation Explained",
    description: "What elevation in UI design actually means.",
    category: "Lessons",
    year: "2024",
    accent: "UI",
    youtubeId: "mKO7v_ZSN4A",
  },
  {
    title: "Design Systems: Typography & Colour",
    description: "Building the typography and colour foundation of a design system.",
    category: "Lessons",
    year: "2024",
    accent: "Design system",
    youtubeId: "zg7cloXQlvA",
  },
];

export const indexVideos: IndexVideo[] = [
  ...baseIndexVideos,
  ...agentUxLibraryEntries,
];

export const videoCategoryOrder: VideoCategory[] = [
  "Builds",
  "Product Analysis",
  "Lessons",
];

// The "UX Engineering" tab: Rahul's own shipped builds. Icons are placeholder
// Phosphor picks until Rahul provides the real set. AgentUX went public with a
// guest mode in July 2026 (no longer Equicom-bound, lives outside the NDA
// gate). Trade Lab and YDex were separated out of the trading umbrella into
// their own public pages; the old exchange pages itself stays NDA-gated and untouched.
export const indexProjects: IndexProject[] = [
  { year: "2026", title: "AgentUX", logo: "/logos/AgentUX.svg", isNew: true, accent: "Research Catalogue", href: "/agentux" },
  { year: "2026", title: "Trade Lab", logo: "/logos/TradeLab.svg", accent: "Exchange Sandbox", href: "/trade-lab" },
  { year: "2025", title: "Deriverse", logo: "/logos/Deriverse.svg", accent: "2nd · Bounty Win", href: "/deriverse" },
];

// The "UI Work" tab on the landing. Synclo and Entytle were retired in August
// 2026: employer write-ups are not the signal this portfolio trades on. Pubkey
// stays because it is contract work on a product that shipped publicly.
// Accents read "sector · medium"; icons are placeholders like above.
export const indexUiWork: IndexProject[] = [
  { year: "2024", title: "Pubkey", logo: "/logos/Pubkey.svg", accent: "Solana · Discord UI", href: "/pubkey" },
];

export const hireProjects: IndexProject[] = indexProjects;

// =============================================================================
// Hire-signal data
// =============================================================================
// hireProfile outlives the /hire page it was written for: /llms.txt builds
// its positioning, methodology and open-to lines from this object, so it is
// the machine-readable profile now rather than one page's copy.

// One-line positioning + methodology tagline. Replaces the 3-paragraph bio.
// Also includes the hire CTA copy and "currently building" anchor.
export const hireProfile = {
  name: "Yamparala Rahul",
  positioning:
    "Design engineer for fintech products. Current employer work is under NDA; public work shows the same systems, prototyping, and product-thinking muscle.",
  methodology:
    "I design from the intersection of what we can ship and what users expect. Prototypes in code, with Claude and Cursor in the loop, fused with backend state and competitor research.",
  handle: "@yamparalarahul1",
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/yamparalarahul/",
  },
  email: "rahulvignanwork@gmail.com",
  openTo: {
    roles: "Senior Product Designer · Design Lead · Financial products & fintech.",
    location: "Bangalore · open to remote-friendly.",
  },
  currentlyBuilding: {
    title: "Fintech product work under NDA.",
    detail: "Current Equicom work is confidential, so public pages show the role and leadership context while detailed artifacts stay gated.",
    link: { href: "/nda", label: "Request access" },
  },
} as const;
