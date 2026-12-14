/**
 * /portfolio: how the home page has shown my work, from the first build to
 * now (Rahul, 24 November 2026). The portfolio is a product of its own, and
 * this is its history: each way the home page presented the work, and the
 * pieces I built and parked along the way.
 *
 * Each era is one state of the home page, dated by the commit that finished
 * it on main. The screenshots were taken on 24 November 2026 by checking
 * that commit out and running it locally, in Light, at 1440 by 900, so they
 * show the page as it was, not a reconstruction. The February and March
 * builds come from old branches: main's history starts on 31 March 2026,
 * but the branches keep the commits from 15 February. The first, an Expo
 * app, is shown as a marker for the day it started, with no screenshot
 * (Rahul, 24 November 2026: it was a starting point, not a page to show).
 * Its capture stays in public/ unused. Exceptions: 25 July is the hover state,
 * since the showreel only opened on hover; 4 November is cut from its
 * full-page shot, because its change sat below the first screen; and in
 * the 9 April shot the visit count reads "…", because it came from Redis,
 * which a local run does not reach.
 *
 * The white-labelled product's old name appears in the 28 March and
 * 9 April project lists. It is blurred in the served images (CLAUDE.md:
 * never name it), and the archived copies of those pages are not linked.
 * Check any new capture for it before adding it.
 *
 * "Built" marks a February or March build with no record that it went
 * live; the Wayback Machine's first copy of hirahul.xyz is from 28 March. The originals
 * (PNG, 2x, plus full-page shots) are kept outside the repo in
 * Yamparala-UX/portfolio-process/home-history/; the page serves 1440 and 720
 * wide WebPs from public/portfolio/Portfolio/history/.
 *
 * Wording comes from the commits and the changelog of the time. Add no fact
 * that is not in one of them.
 */

export type EraKind = "built" | "shipped" | "prototype" | "parked" | "now";

export const ERA_KIND_LABEL: Record<EraKind, string> = {
  /* Committed and run, but with no record that it went live. */
  built: "Built",
  shipped: "Shipped",
  prototype: "Prototype",
  parked: "Parked",
  now: "Now",
};

export type EraShot = {
  /** Path without the width suffix; the page adds -720.webp and -1440.webp. */
  base: string;
  alt: string;
};

export type EraLink = { href: string; label: string; newTab?: boolean };

export type HomeEra = {
  /** ISO date, YYYY-MM-DD. */
  date: string;
  title: string;
  summary: string;
  kind: EraKind;
  /** The commit on main that this state is captured from, and its PR. */
  build?: { sha: string; pr?: number };
  shots?: readonly EraShot[];
  /** Words shown in the screenshot's place, for an entry that marks a day
   *  rather than shows a page (the first one, 15 February 2026). */
  marker?: string;
  links?: readonly EraLink[];
};

/** The repo is private (24 November 2026), so build references are shown
 *  as text. If it goes public, set this and they become links. */
export const REPO_PUBLIC = false;
export const REPO_URL = "https://github.com/yamparalarahul27/Yamparala-Portfolio";

const H = "/portfolio/Portfolio/history";

/** Oldest first here, so a new era is added at the end; /portfolio shows
 *  them newest first. */
export const HOME_ERAS: readonly HomeEra[] = [
  {
    date: "2026-02-15",
    title: "Where it started",
    summary: "The day I started building this site.",
    kind: "built",
    build: { sha: "a8768ed" },
    marker: "Day one",
  },
  {
    date: "2026-02-15",
    title: "Into Next.js",
    summary:
      "The same day I rebuilt it in Next.js: my name centred on a light, dotted page, two ways to reach me, and one project card, for Deriverse.",
    kind: "built",
    build: { sha: "81a40b3" },
    shots: [{ base: `${H}/2026-02-15-81a40b3`, alt: "My name centred on a light dotted page, with links to reach me and a Deriverse project card." }],
  },
  {
    date: "2026-02-20",
    title: "A brutalist top bar",
    summary:
      "A full redesign in a minimal, brutalist style: my photo, name and role in a top bar, boxed buttons to reach me, then Selected Work as rows of text beside a greyscale image.",
    kind: "built",
    build: { sha: "5db88d5" },
    shots: [{ base: `${H}/2026-02-20-5db88d5`, alt: "A top bar with my photo and name, and Selected Work rows with greyscale images." }],
  },
  {
    date: "2026-02-28",
    title: "A centred hero",
    summary: "The top bar became a centred hero: my photo, a large name and my role, over the same work rows.",
    kind: "built",
    build: { sha: "603aaec" },
    shots: [{ base: `${H}/2026-02-28-603aaec`, alt: "A centred hero with my photo, a large name and two boxed buttons, over a greyscale Deriverse card." }],
  },
  {
    date: "2026-03-26",
    title: "A top nav and a real introduction",
    summary:
      "A navigation bar across the top, and a hero that says who I am: a UX designer turned design engineer. The projects now lead with Pubkey.",
    kind: "built",
    build: { sha: "3ae025b" },
    shots: [{ base: `${H}/2026-03-26-3ae025b`, alt: "A top navigation bar, a centred introduction, and a Pubkey project card." }],
  },
  {
    date: "2026-03-28",
    title: "The bio becomes home",
    summary:
      "The bio page took the home page's place: three short paragraphs and a list of thirteen projects with their year and status, on a dot-grid canvas with a pixel dog in the corner.",
    kind: "shipped",
    build: { sha: "9f59de7" },
    shots: [{ base: `${H}/2026-03-28-9f59de7`, alt: "A short bio over a list of thirteen projects with their year and status, on a dot-grid background." }],
  },
  {
    date: "2026-04-09",
    title: "A list of projects",
    summary:
      "The same list with AgentUX at the top, on a dotted grid, and a footer with a live visit count, the site's version and my location.",
    kind: "shipped",
    build: { sha: "88ea2c3" },
    shots: [{ base: `${H}/2026-04-09-88ea2c3`, alt: "A bio over a list of thirteen projects led by AgentUX, on a faint dotted grid." }],
  },
  {
    date: "2026-06-27",
    title: "Proof under the bio",
    summary:
      "One centred column. Keywords in the bio show their proof when you hover them, Resume joins the contact line, and the list comes down to four projects.",
    kind: "shipped",
    build: { sha: "e2e3c84" },
    shots: [{ base: `${H}/2026-06-27-e2e3c84`, alt: "A centred bio with underlined keywords, and a short list of four projects." }],
  },
  {
    date: "2026-07-18",
    title: "Two kinds of work",
    summary: "A toggle between UX Engineering and UI Work, over four products with their icons.",
    kind: "shipped",
    build: { sha: "3143a6d" },
    shots: [{ base: `${H}/2026-07-18-3143a6d`, alt: "The bio over a UX Engineering and UI Work toggle, and four products with their icons." }],
  },
  {
    date: "2026-07-25",
    title: "A reel in the headshot",
    summary:
      "Hover my headshot and a 40-second showreel opens in the desktop gutter; on phones it played full screen.",
    kind: "shipped",
    build: { sha: "30b0628" },
    shots: [{ base: `${H}/2026-07-25-30b0628`, alt: "The showreel open beside the bio: a large video of me in the right gutter." }],
  },
  {
    date: "2026-08-15",
    title: "AgentUX alone",
    summary: "The bio on the left, and the rest of the screen given to one product: AgentUX, on a MacBook and an iPhone.",
    kind: "shipped",
    build: { sha: "55f0dcf" },
    shots: [{ base: `${H}/2026-08-15-55f0dcf`, alt: "The bio beside one large AgentUX section with the catalogue on a MacBook and an iPhone." }],
  },
  {
    date: "2026-09-25",
    title: "Four cards beside the bio",
    summary:
      "Four products as cards, each with a one-line promise, beside a pinned bio and a WhatsApp QR code.",
    kind: "shipped",
    build: { sha: "4283796" },
    shots: [{ base: `${H}/2026-09-25-4283796`, alt: "The bio and a WhatsApp QR code beside a two-by-two grid of product cards." }],
  },
  {
    date: "2026-10-20",
    title: "Ask, at the bottom",
    summary: "The showreel came off, and Ask moved to a composer docked under the cards, with suggested questions.",
    kind: "shipped",
    build: { sha: "be8be77" },
    shots: [{ base: `${H}/2026-10-20-be8be77`, alt: "The card grid, with an Ask composer docked at the bottom centre." }],
  },
  {
    date: "2026-10-27",
    title: "A 3D desk",
    summary:
      "The home page as one 3D room: me at the desk with two MacBooks, my bike and a card file of selected work. Drag to look around, and click a thing to fly in to it.",
    kind: "prototype",
    shots: [{ base: `${H}/2026-10-27-3d-desk`, alt: "The 3D desk: me seated at a long desk with two MacBooks, a card file and my bike, in navy and an iridescent gradient." }],
    links: [{ href: "/htmls/home-lines.html", label: "Open the 3D desk", newTab: true }],
  },
  {
    date: "2026-11-02",
    title: "Two ways in",
    summary:
      "A first screen asked if you were hiring or a designer, over one illustrated desk split in two, and put your kind of work first. Shaina's signature sits in the corner.",
    kind: "parked",
    shots: [{ base: `${H}/2026-11-02-two-ways-in`, alt: "Let me know who you are: one illustrated desk, a hiring manager on the left and a creative designer on the right." }],
    links: [{ href: "/", label: "Try it on the Playground" }],
  },
  {
    date: "2026-11-03",
    title: "One centred column",
    summary:
      "The bio, four career stamps and a row of three tiles, read top to bottom in one column, with Ask and the controls in a dock.",
    kind: "shipped",
    build: { sha: "380bf12", pr: 391 },
    shots: [{ base: `${H}/2026-11-03-380bf12`, alt: "One centred column: name, four postage-stamp career cards, and tiles for case studies, WhatsApp and the resume." }],
  },
  {
    date: "2026-11-04",
    title: "Products on their devices",
    summary: "Below the stamps, What I shipped: YamDrive on an iPhone and an Apple Watch in front of my bike, then the Experiments.",
    kind: "shipped",
    build: { sha: "0e9a6d2", pr: 396 },
    shots: [{ base: `${H}/2026-11-04-0e9a6d2`, alt: "A YamDrive card with the app on an iPhone and an Apple Watch in front of the bike, a row of product icons, and Experiments." }],
  },
  {
    date: "2026-11-17",
    title: "Three products lead",
    summary:
      "What I'm shipping comes right after my introduction: YamDrive, AgentUX and Trade Lab, each in a device preview with a status line.",
    kind: "shipped",
    build: { sha: "c0a6e3f", pr: 424 },
    shots: [{ base: `${H}/2026-11-17-c0a6e3f`, alt: "What I'm shipping: three app icons, YamDrive selected, and three iPhone screens in a row." }],
  },
  {
    date: "2026-11-24",
    title: "Two versions",
    summary:
      "The minimal site stays the home page, and an interactive one is being built beside it, on a design canvas. The home page will link to it once it is ready.",
    kind: "now",
    shots: [
      { base: `${H}/2026-11-24-minimal`, alt: "The minimal home page: my bio, then What I'm shipping, led by the Portfolio's past home pages on iMacs." },
      { base: `${H}/2026-11-24-interactive`, alt: "The interactive home page: my name in a selection box on a green mat, with sticky notes and a card for each company I worked at." },
    ],
    links: [
      { href: "/portfolio/two-versions", label: "Why two, and how I am building it" },
      { href: "https://www.hirahul.xyz/", label: "Open the minimal version" },
      { href: "/interactive", label: "Open the interactive version" },
    ],
  },
];

export function formatEraDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
