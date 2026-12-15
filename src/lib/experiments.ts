/**
 * The Playground (exp.hirahul.xyz): interaction pieces Rahul is trying out, each one
 * something a visitor can try, not only read about. Started on 3 November
 * 2026, when the finger cursor came off the site to be polished: Rahul wanted
 * a home for pieces like it, with where each one stands.
 *
 * Add an entry when a piece is worth showing and works; a broken demo costs
 * more than it shows. Every line here comes from the piece's own notes in the
 * code; add no claim the code does not back.
 *
 * Visitors see the page as the Playground (Rahul, 19 November 2026: the word
 * people use for it); these names stay "experiments". On 14 December 2026 the
 * pieces moved out of the portfolio into this repo, served at exp.hirahul.xyz;
 * their old /experiments addresses on hirahul.xyz redirect here. Since
 * that day nothing on the page runs: each piece shows a still, and a click
 * opens it, a stand-alone demo or an outside app in a new tab, outside the
 * site. Five live previews running in their boxes slowed the page.
 */

import { MELLO_ORIGIN } from "@/lib/mello-assets";

const DIR = "/portfolio/Experiments";

export type ExperimentStatus = "Parked" | "Exploring" | "Shipped";

export type Experiment = {
  slug: string;
  title: string;
  status: ExperimentStatus;
  /** Month and year it was built. */
  started?: string;
  summary: string;
  /** Where it stands, and why. */
  standing: string;
  /** A stand-alone demo under public/htmls, opened in a new tab. Its query,
   *  if any, matches the demo to its still (Dot wave's is dark). */
  standalone?: { src: string; label: string };
  /** A demo built into the site instead, rendered by the page by name. */
  demo?: "visitor-path";
  /** A page of its own: on this site it opens in place, elsewhere in a new
   *  tab. */
  href?: string;
  /** Open `href` with a full page load, not a client-side route change. The
   *  interactive version needs it: its intro is switched on by a script that
   *  runs before the first paint, which a route change never runs. */
  fullLoad?: true;
  /** The compact still remains available to legacy tiles. */
  preview: { src: string; alt: string; sources?: { src: string; width: number }[] };
  /** A larger still, 16:10 and sharp at 2x, that the Playground shows across
   *  the full column in place of `preview` (Rahul, 19 November 2026: the Metro
   *  card should use the full width, with an HD shot of the running app).
   *  `preview` stays for the home page's tile. Sizes smallest first. */
  wide?: { sources: { src: string; width: number }[]; width: number; height: number };
};

function cardSources(slug: string) {
  return [960, 1440].map(width => ({ src: `${DIR}/${slug}-${width}.webp`, width }));
}

export const DESIGN_STUDIES: Experiment[] = [
  {
    slug: "netflix",
    title: "Netflix",
    status: "Exploring",
    summary: "An independent study of Netflix on mobile.",
    standing: "Browse 26 screens covering profiles, discovery, downloads and landscape playback.",
    href: "/netflix",
    preview: { sources: cardSources("netflix"), src: `${DIR}/netflix-960.webp`, alt: "Netflix episodes, logo and search results" },
  },
  {
    slug: "apple-fitness",
    title: "Apple Fitness",
    status: "Exploring",
    summary: "An independent study of Apple Fitness and Fitness+.",
    standing: "Explore 28 screens from activity goals to landscape workout playback.",
    href: "/apple-fitness",
    preview: { sources: cardSources("apple-fitness"), src: `${DIR}/apple-fitness-960.webp`, alt: "Apple Fitness activity and workouts" },
  },
  {
    slug: "uber",
    title: "Uber",
    status: "Exploring",
    summary: "An independent study of Uber’s rider and driver interfaces.",
    standing: "Explore 53 screens with simulated rides, account setup and payments.",
    href: "/uber",
    preview: { sources: cardSources("uber"), src: `${DIR}/uber-960.webp`, alt: "Uber rider and driver interface study" },
  },
];

export const EXPERIMENTS: Experiment[] = [
  {
    slug: "realms",
    title: "Realms UI",
    status: "Exploring",
    summary: "A DAO member dashboard for Dean’s List.",
    standing: "Explore the member map, proposals, tokens, calendar and org chart.",
    href: "/realms",
    preview: { sources: cardSources("realms"), src: `${DIR}/realms-960.webp`, alt: "Realms dashboard with a globe and treasury balances" },
  },
  {
    slug: "synclo-patient",
    title: "Synclo Patient",
    status: "Exploring",
    summary: "A patient’s mobile companion for hospital visits.",
    standing: "Explore hospital updates, reports, appointments and sample conversations.",
    href: "/synclo-patient",
    preview: { sources: cardSources("synclo-patient"), src: `${DIR}/synclo-patient-960.webp`, alt: "Synclo Patient home, appointment calendar and learning library" },
  },
  {
    slug: "synclo-qms",
    title: "Synclo QMS",
    status: "Exploring",
    summary: "A clinic queue and consultation dashboard.",
    standing: "Explore queues, referrals, patient records and consultation flows.",
    href: "/synclo-qms",
    preview: { sources: cardSources("synclo-qms"), src: `${DIR}/synclo-qms-960.webp`, alt: "Synclo QMS clinic dashboard and live queue" },
  },
  {
    slug: "synclo-doctor",
    title: "Synclo Doctor",
    status: "Exploring",
    summary: "A mobile workspace for hospital doctors.",
    standing: "Explore patient rounds, appointments, referrals and conversations.",
    href: "/synclo-doctor",
    preview: { sources: cardSources("synclo-doctor"), src: `${DIR}/synclo-doctor-960.webp`, alt: "Synclo Doctor dashboard, patient rounds and appointments" },
  },
  {
    slug: "synclo-checkin",
    title: "Synclo CheckIn",
    status: "Exploring",
    summary: "A mobile companion for hospital visits.",
    standing: "Explore check-in, appointments, health tracking, insurance and lab reports.",
    href: "/synclo-checkin",
    preview: { sources: cardSources("synclo-checkin"), src: `${DIR}/synclo-checkin-960.webp`, alt: "Synclo CheckIn health score, medicine reminders and hospital overview" },
  },
  {
    slug: "telecom-ai",
    title: "Telecom AI",
    status: "Exploring",
    summary: "A telecom operations dashboard and guided assistant.",
    standing: "Explore 19 screens from network monitoring to a simulated plan launch.",
    href: "/telecom-ai",
    preview: { sources: cardSources("telecom-ai"), src: `${DIR}/telecom-ai-960.webp`, alt: "Telecom AI network map and assistant" },
  },
  {
    slug: "embark",
    title: "Embark",
    status: "Exploring",
    summary: "A mobile coding course with a learner profile, settings and Pro plans.",
    standing: "Try the learner and pricing carousels. Selections are temporary.",
    href: "/embark",
    preview: { sources: cardSources("embark"), src: `${DIR}/embark-960.webp`, alt: "Embark learner selection, course profile and Pro membership" },
  },
  {
    slug: "cryptopool",
    title: "CryptoPool",
    status: "Exploring",
    summary: "Desktop wallets, mobile checkout and merchant payments.",
    standing: "Explore 13 desktop and 35 mobile views with simulated payments.",
    href: "/cryptopool",
    preview: { sources: cardSources("cryptopool"), src: `${DIR}/cryptopool-960.webp`, alt: "CryptoPool dashboard and mobile payment gateway" },
  },
  {
    slug: "viggify",
    title: "Viggify",
    status: "Exploring",
    summary: "A gaming and streaming coach marketplace.",
    standing: "Explore coaches, workshop booking, profiles and the original wireframes.",
    href: "/viggify",
    preview: { sources: cardSources("viggify"), src: "/portfolio/Experiments/viggify-480.webp", alt: "Viggify talent enrollment" },
  },
  {
    slug: "inveso",
    title: "Inveso",
    status: "Exploring",
    summary: "A mobile crypto portfolio with asset charts and exchange tracking.",
    standing: "Browse six screens and three panels with static sample data.",
    href: "/inveso",
    preview: { sources: cardSources("inveso"), src: "/portfolio/Experiments/inveso-480.webp", alt: "Inveso dashboard and asset charts" },
  },
  {
    slug: "daxp",
    title: "DaxP",
    status: "Exploring",
    summary: "A mobile healthcare app for booking vaccines, managing prescriptions and finding care.",
    standing: "Explore 109 screens and panels. Swipe between views or scan the QR code to continue on your phone. All services are simulated.",
    href: "/daxp",
    preview: { sources: cardSources("daxp"), src: "/portfolio/Experiments/daxp-480.webp", alt: "DaxP welcome, home and family care screens" },
  },
  {
    slug: "teampuzzle",
    title: "Team Puzzle",
    status: "Exploring",
    summary: "A team workspace with a task board, weekly calendar and project timeline.",
    standing: "Explore seven screens. Try drafting a task or opening the upload and Pro dialogs. Nothing is uploaded or charged.",
    href: "/teampuzzle",
    preview: { sources: cardSources("teampuzzle"), src: "/portfolio/Experiments/teampuzzle-480.webp", alt: "Team Puzzle task board with the expanded workspace sidebar" },
  },
  {
    slug: "freightquote",
    title: "FreightQuote",
    status: "Exploring",
    summary: "An air and ocean freight quote from shipment details to carrier offers.",
    standing: "Continue as a guest to try the four steps. Prices are examples. Signing in and saving a quote are simulated.",
    href: "/freightquote",
    preview: { sources: cardSources("freightquote"), src: "/portfolio/Experiments/freightquote-480.webp", alt: "FreightQuote shipment form and four-step progress indicator" },
  },
  {
    slug: "finfold",
    title: "FinFold",
    status: "Exploring",
    summary: "A portfolio dashboard with performance charts, asset allocation and a personal finance assistant called Jin.",
    standing: "Five screens from my Figma designs. Try the allocation chart or select Jin in the sidebar. The figures and prompts are examples.",
    href: "/finfold",
    preview: { sources: cardSources("finfold"), src: "/portfolio/Experiments/finfold-480.webp", alt: "FinFold portfolio overview with performance, allocation and risk charts" },
  },
  {
    slug: "pubkey",
    title: "PubKey",
    status: "Exploring",
    summary: "A desktop interface for joining Solana communities, browsing NFT collections and managing Discord roles.",
    standing: "Explore 60 screens from my Figma designs. Sign-in, wallet linking and admin actions are simulated.",
    href: "/pubkey",
    preview: { sources: cardSources("pubkey"), src: "/portfolio/Experiments/pubkey-480.webp", alt: "PubKey’s IslandDAO collection with pixel art NFTs" },
  },
  {
    slug: "previous-homepage",
    title: "The previous homepage",
    status: "Shipped",
    summary: "My previous homepage, with the introduction, shipped products, career stamps and playground.",
    standing: "Preserved here while the minimal panorama becomes the front page.",
    href: "/previous-homepage",
    preview: { sources: cardSources("previous-homepage"), src: "/portfolio/Portfolio/history/2026-11-24-minimal-720.webp", alt: "The previous live homepage with my introduction and shipped products" },
  },
  {
    /* The interactive version of the site (src/app/interactive). Until 12
       December 2026 the home page asked each new visitor to pick Minimal or
       Interactive, and had a Flip control to it. Rahul then made the minimal
       home the only landing and moved this one here, as an experiment. Its
       URL stays /interactive, as the previous homepage stays at /h2. The
       summary and standing are PLACEHOLDER wording from the page's own notes
       and its line in ask-page-context.ts; Rahul has not written them yet. */
    slug: "interactive",
    title: "The interactive version",
    status: "Exploring",
    started: "November 2026",
    summary: "My site as a design canvas: my story on a green cutting mat, from the companies I have worked at to my team, my certificates, how I build with AI, my work and my videos.",
    standing: "Still in progress, and a demo here: the postcard is not posted, and Ask Rahul answers only the questions it offers. It was a second way into my site until December 2026. The minimal version is now the front page, and this one lives here.",
    href: "/interactive",
    fullLoad: true,
    preview: { sources: [{ src: "/portfolio/Portfolio/history/2026-11-27-interactive-1440.webp", width: 1440 }], src: "/portfolio/Portfolio/history/2026-11-27-interactive-720.webp", alt: "The interactive version: my name in a selection box on a green cutting mat, with a coin, keys and other objects around it" },
  },
  {
    slug: "blossom",
    title: "Blossom",
    status: "Exploring",
    summary: "A pixel blossom tree, inspired by Bangalore’s pink trumpet trees.",
    standing: "Grow the tree and shake its branches to make petals fall. The original tree from my homepage, with a place of its own.",
    href: "/blossom",
    preview: { sources: cardSources("blossom"), src: `${DIR}/blossom-480.webp`, alt: "My pixel blossom tree, with pink flowers and fallen petals" },
  },
  {
    slug: "bengaluru-metro",
    title: "Bengaluru Metro",
    status: "Exploring",
    summary: "A public experiment I built to explore how to represent the complexity of Bengaluru Metro, first in 2D and then in 3D. Train movement is linked to metro timings.",
    standing: "Explore the Purple, Green and Yellow lines, station names in English and Kannada, and city landmarks. Switch between the 2D map and 3D view in the live app.",
    href: "https://bengaluru-metro.vercel.app/",
    preview: { src: `${DIR}/bengaluru-metro-480.webp`, alt: "Bengaluru Metro map showing the Purple, Green and Yellow lines" },
    /* Captured from the live app on 19 November 2026, the 2D map at 2x,
       cropped to the lines with their trains running. */
    wide: {
      sources: [896, 1344, 1792].map((width) => ({ src: `${DIR}/bengaluru-metro-${width}.webp`, width })),
      width: 1792,
      height: 1120,
    },
  },
  {
    slug: "dot-wave",
    title: "Dot wave",
    status: "Exploring",
    summary: "The first thing I created with code at Equicom: a moving field of dots to show what we could have as a background. Move your pointer through it and adjust the wave, spacing and size.",
    standing: "The background is back as a standalone experiment, adapted from the portfolio's archived canvas effect.",
    standalone: { src: "/htmls/dot-wave.html?theme=dark", label: "Dot wave background playground" },
    preview: { sources: cardSources("dot-wave"), src: `${DIR}/dot-wave-dark-480.webp`, alt: "A field of blue and violet dots moving in waves on a dark background" },
  },
  {
    slug: "mello",
    title: "Mello's playground",
    status: "Parked",
    started: "October 2026",
    summary: "A pixel dog who follows the pointer, chases a thrown ball, eats and goes home to his kennel.",
    standing: "Mello and his sprite sheet are John Phamous's. I built the play interactions around him. Kept here as an experiment.",
    href: "/mello",
    preview: { src: `${MELLO_ORIGIN}/portfolio/Experiments/mello-480.webp`, alt: "Mello, John Phamous's pixel dog, beside his kennel" },
  },
  {
    // Moved from the AgentUX case study on 17 November 2026; it was
    // /agentux/gallery-wall, which now redirects here.
    slug: "gallery-wall",
    title: "Gallery Wall",
    status: "Parked",
    started: "August 2026",
    summary: "An AgentUX experiment in browsing the catalogue by eye: a hand-picked wall of screens, laid out to be scanned rather than searched.",
    standing: "AgentUX has grown from a catalogue into a tracker for designers who work with AI, so the wall is not shipping. Its page keeps the clip and the questions it is still open on.",
    href: "/gallery-wall",
    preview: { sources: [{ src: "/portfolio/AgentUX/AgentUXTabFace-1080.webp", width: 1080 }, { src: "/portfolio/AgentUX/AgentUXTabFace.webp", width: 2139 }], src: "/portfolio/AgentUX/AgentUXTabFace-1080.webp", alt: "AgentUX catalogue" },
  },
  {
    slug: "notes-signpost",
    title: "Notes: the 3D signpost",
    status: "Parked",
    started: "October 2026",
    summary: "The old Notes index as a 3D signpost, with four illustrated signs, curved brackets and a glowing lantern. Turn it around and adjust the light, spacing and movement.",
    standing: "The signpost playground is back here to explore. The articles remain archived; the signs show their public titles.",
    standalone: { src: "/htmls/notes-signpost.html", label: "Notes signpost playground" },
    preview: { sources: cardSources("notes-signpost"), src: `${DIR}/notes-signpost-480.webp`, alt: "Four Notes signs on a 3D signpost beneath a lantern" },
  },
  {
    slug: "who-is-visiting",
    title: "Who is visiting",
    status: "Parked",
    started: "October 2026",
    summary:
      "A first screen that asks if you are hiring or a designer. One illustrated desk splits in two, a half for each, in the style of Shaina's illustrations, and the half you pick fills the screen and puts your kind of work first.",
    standing:
      "It opened the home page until November 2026, and comes back there once the creative side, the room below, is ready. Trying it here saves nothing.",
    demo: "visitor-path",
    preview: { sources: [{ src: "/portfolio/Visitor Path/scene-light.webp", width: 1672 }], src: "/portfolio/Visitor Path/scene-light.webp", alt: "Illustrated visitor desk" },
  },
  {
    slug: "home-in-lines",
    title: "3D room",
    status: "Exploring",
    started: "October 2026",
    summary:
      "The home page as one 3D room: me at the desk with two MacBooks, my bike and a card file of selected work, in navy and an iridescent gradient. Drag to look around, scroll to zoom, and click a thing to fly in to it.",
    standing: "The direction for the creative side of the site, still being built.",
    standalone: { src: "/htmls/home-lines.html", label: "The 3D room" },
    preview: { sources: cardSources("home-in-lines"), src: `${DIR}/home-in-lines-480.webp`, alt: "The 3D room: me at the desk with two MacBooks, and my bike" },
  },
  {
    slug: "finger-cursor",
    title: "A finger that taps",
    status: "Parked",
    started: "November 2026",
    summary:
      "A hand-drawn pointing hand in place of the mouse pointer. On a click the finger folds at each knuckle, base first, and springs back past straight before it settles, and a ring opens where the tip touches.",
    standing:
      "Built for the screen that asks who is visiting, then the home page. Parked for polish before it ships, so the site shows the system pointer for now.",
    standalone: { src: "/htmls/finger-cursor.html", label: "Finger cursor demo" },
    preview: { sources: cardSources("finger-cursor"), src: `${DIR}/finger-cursor-480.webp`, alt: "A hand-drawn pointing hand, at rest" },
  },
  {
    slug: "stamp-fold",
    title: "A stamp that folds",
    status: "Shipped",
    started: "November 2026",
    summary:
      "My career stamps, each folded in two like the iPhone Duo when it is shut. On hover the top half lifts at its free edge and opens to the other side, onto what I did there and one number. Drag the fold by hand, or change the bounce, the speed and the depth.",
    standing:
      "On the home page's stamps since November 2026, with the bounce, speed and depth I set here.",
    standalone: { src: "/htmls/stamp-fold.html", label: "Stamp fold demo" },
    preview: { sources: cardSources("stamp-fold"), src: `${DIR}/stamp-fold-480.webp`, alt: "The Equicomtech career stamp folded open: Design Lead, Fintech, built the design team from 0 to 4" },
  },
];
