/**
 * The home page's "What I shipped" section (Rahul, 4 November 2026): the
 * products he shipped, one at a time. Trade Lab is a working MVP, AgentUX is
 * used by his team every day, YamDrive is live on the App Store, YamVideo is
 * his Mac editor, and Deriverse is a bounty product that placed 2nd. YamDraw,
 * his iPad app, is shipped as far as he is concerned but not ready for
 * others: its tab has its icon like the rest, and its panel says where it
 * stands. A row of
 * product icons picks one, and a large panel below shows it, after a
 * reference he shared. It replaced the row of three project cards.
 *
 * Each panel leads with what the thing is and why Rahul made it, the two
 * things CLAUDE.md asks every project to lead with. Every line is taken from
 * the project's own page or its card, not written for this panel:
 * - AgentUX: /agentux's intro and its Mobbin line, and the card's "so I find
 *   them again". The exception: its one-line `what`, written for this panel
 *   at Rahul's ask on 19 November 2026 and reworded by him on 21 November.
 * - Trade Lab: /trade-lab's intro and the card's sentence.
 * - YamDrive: /yamdrive's metadata and intro, and the App Store date.
 * - YamVideo and YamDraw: /yamvideo's header and each app's panel there.
 * - Deriverse: /deriverse's intro and its entry in apps.ts.
 *
 * The shots are the ones the cards showed, at the same files.
 */

import type { DeviceArtKey } from "./device-art";
import { HOME_ERAS } from "./portfolio-timeline";

export type ShowcaseKey = "portfolio" | "agentux" | "tradelab" | "yamdrive" | "yamvideo" | "deriverse" | "yamdraw";

/**
 * What a project is built on, or for, as logos under its name (Rahul, 12
 * November 2026: logos in place of the three icon-led facts, which mostly had
 * no brand behind them). Each one is read off the project's own repo: its
 * package.json, its Xcode or Swift package, or its README. AgentUX's are
 * Rahul's own list (12 November 2026).
 */
export type BuiltWithKey =
  | "appStore" | "iosAndIpados" | "macos" | "ipados"
  | "safariWebExtension" | "expo" | "supabase" | "cloudflare" | "mcp"
  | "swift" | "ffmpeg" | "nextjs" | "solana" | "superteam";

export type BuiltWith = {
  name: string;
  /** Said quieter after the name, in brackets. */
  note?: string;
  /** Said only to a screen reader, after the name: a fact the short label
   *  leaves out. */
  spokenNote?: string;
  src: string;
  /** A one-colour mark, painted through a mask in the text's colour, so it
   *  turns in Dark: only for brands whose own mark is one colour (Apple,
   *  Expo, Next.js, MCP). Left out for a mark in colour, which shows as the
   *  brand draws it. */
  tint?: "ink";
  /** The mark's box in px, [width, height], when 16 by 16 does not look the
   *  size of the rest (Rahul, 12 November 2026: balance the row). A filled
   *  tile or the solid Apple reads big at 16, so it is drawn smaller; the
   *  wide, flat Cloudflare cloud reads small, so its box is wider. */
  box?: readonly [number, number];
};

/**
 * Each brand's own mark, cross-checked on 12 November 2026 after Rahul
 * caught Safari as a tinted outline, not Apple's compass:
 * - in colour, as the brand draws it: App Store, Cloudflare, Supabase,
 *   Swift and FFmpeg from Gil Barbara's logos (CC0); Safari from Devicon
 *   (MIT); Solana and Superteam as they already were in public/logos;
 * - in one colour, as the brand itself does: Apple, Next.js and MCP from
 *   Simple Icons (CC0), and Expo, following the text colour.
 * AgentUX's web app and its Safari extension are one entry, "Safari Web
 * Extension", Apple's own name for it (Rahul).
 */
const TILE = [14, 14] as const;
const APPLE = [13, 15] as const;

export const BUILT_WITH: Record<BuiltWithKey, BuiltWith> = {
  appStore: { name: "App Store", src: "/logos/app-store.svg", box: TILE },
  /* AgentUX's iPhone and iPad apps as one item (Rahul, 19 November 2026), so
     its row fits one line: it was "iOS" and "iPadOS (in progress)". */
  iosAndIpados: { name: "iOS & iPadOS", spokenNote: "iPadOS in progress", src: "/logos/apple.svg", tint: "ink", box: APPLE },
  macos: { name: "macOS", src: "/logos/apple.svg", tint: "ink", box: APPLE },
  ipados: { name: "iPadOS", src: "/logos/apple.svg", tint: "ink", box: APPLE },
  safariWebExtension: { name: "Safari Web Extension", src: "/logos/safari.svg" },
  expo: { name: "Expo", src: "/logos/expo.svg", tint: "ink", box: [15, 14] },
  supabase: { name: "Supabase", src: "/logos/supabase.svg", box: [15, 15] },
  cloudflare: { name: "Cloudflare", src: "/logos/cloudflare.svg", box: [21, 16] },
  mcp: { name: "MCP", src: "/logos/mcp.svg", tint: "ink", box: [15, 15] },
  swift: { name: "Swift", src: "/logos/swift.svg", box: TILE },
  ffmpeg: { name: "FFmpeg", src: "/logos/ffmpeg.svg", box: [15, 15] },
  nextjs: { name: "Next.js", src: "/logos/nextjs.svg", tint: "ink" },
  solana: { name: "Solana", src: "/logos/Solana.svg", box: [16, 14] },
  superteam: { name: "Superteam", src: "/logos/superteam/superteam.webp", box: TILE },
};

export type ShowcaseScreen = {
  device?: DeviceArtKey;
  /** Still being built: a black and yellow road-barrier strip across the
   *  screen (Rahul, 24 November 2026: "not the board", the striped barrier
   *  on a road). */
  inProgress?: boolean;
  imagePosition?: string;
  src: string;
  width: number;
  height: number;
  label: string;
};

/** The Portfolio leads (Rahul, 24 November 2026): "the oldest and always
 *  improving one". */
export const FEATURED_SHOWCASE_KEYS: readonly ShowcaseKey[] = ["portfolio", "agentux", "yamdrive", "tradelab"];

/** Products a panel's `what` names by their app icon: see app-icons.ts. */
export { NAMED_APP_ICONS } from "./app-icons";

/** Logos a panel's `what` shows in place of words, with the words kept for
 *  screen readers. Each logo is a one-colour mark from brand-marks.tsx, or a
 *  file shown as the brand draws it (Rahul, 21 November 2026: YamDrive is
 *  for iPhone and Android, so both logos stand where "iPhone" was). */
export const NAMED_LOGOS_ONLY: Record<string, { label: string; logos: readonly ({ mark: string } | { src: string })[] }> = {
  iphoneAndAndroid: { label: "iPhone and Android", logos: [{ mark: "apple" }, { src: "/logos/android.svg" }] },
};

export type ShowcaseProject = {
  key: ShowcaseKey;
  /** Real, public-safe captures for the featured homepage gallery. */
  screens?: readonly ShowcaseScreen[];
  /** The product's name: the icon's tooltip and accessible name. */
  name: string;
  /** Logos under the name: what it is built on, or for. */
  builtWith: readonly BuiltWithKey[];
  /** The product's own colour, for a small Easter egg: hovering its link
   *  fills the button with it and reflects it on the cards' top edges below
   *  (Rahul, 21 November 2026: Trade Lab yellow, AgentUX blue, YamDrive none
   *  for now). `ink` is the button's text on it, chosen for contrast (at
   *  least 4.5:1). Left out where there is none. */
  accent?: { color: string; ink: string };
  /** Where it stands, in Rahul's words (12 November 2026): who can use it,
   *  and for AgentUX the facts behind that. Since 19 November 2026 it is a
   *  sentence that follows `what` in the panel's paragraph, quieter than it,
   *  not a chip beside the name (Rahul: the logos took that place). Text in
   *  `**double asterisks**` is set bold, for the numbers that are the proof.
   *  Left out where he has not said. */
  status?: string;
  /** The product's app icon, for its tab: a file, or for a product whose
   *  mark is a plain tile, the tile's colour. */
  icon: { src: string } | { tile: string };
  /** Where a product not ready for others stands, under its two columns. */
  standing?: string;
  /** The panel's heading: the project's claim, as on its card. */
  title: string;
  /** What it is, in one line. `{name}` names a product by its logo and its
   *  name, kept on one line: a one-colour mark from brand-marks.tsx (Mobbin,
   *  Linear), or an app icon from NAMED_APP_ICONS (Binance, Royal Enfield).
   *  A name in NAMED_LOGOS_ONLY shows its logos alone, its words spoken. */
  what: string;
  /** Left out where the panel says only what the product is (YamDraw). */
  why?: string;
  href: string;
  linkLabel: string;
  /** A product that is still being built: its link wears the same black
   *  and yellow barrier stripes as an in-progress screen. */
  inProgress?: boolean;
  shot: {
    /** Smallest first; see StaticImage. A scene on a plain backdrop has
     *  none. */
    sources?: readonly { src: string; width: number }[];
    width?: number;
    height?: number;
    alt: string;
    /** `object-position` for the crops: the tab's square and, for a wide
     *  shot, the panel's frame. */
    position?: string;
    /** A plain backdrop for a scene with no picture: a CSS background. */
    backdrop?: string;
    /** A desk across the foot of the scene, for the devices to stand on:
     *  a CSS background (Rahul, 4 November 2026: real-world context). */
    desk?: string;
    /** Devices in front of the picture or backdrop, back to front. The
     *  shot's alt names what they show, so each device's own alt is
     *  empty. */
    scene?: readonly SceneItem[];
  };
};

/**
 * One thing in a cover scene (Rahul, 4 November 2026: each product in a
 * real setting, on its makers' own devices).
 * - `art`: a screen inside a maker's own device render (device-art.ts):
 *   Apple's iPhone, Watch, iPad and iMac bezels, Google's Pixel art.
 * - `framed`: a picture that already has its device or product shape
 *   (AgentUX's own MacBook capture).
 * - `monitor`: a plain monitor, drawn here, for the web apps, which Apple's
 *   licence does not cover; `mug`, `journal`, `notes` and `pencil`: objects
 *   that set the scene, drawn here (DeviceMocks.tsx).
 * `place` is in container units of the frame (cqw, cqh), so a scene keeps
 * its shape at every width.
 */
export type SceneItem = {
  device: "art" | "framed" | "monitor" | "mug" | "journal" | "notes" | "pencil";
  /** For `monitor`: the address in its browser bar. */
  url?: string;
  /** For `art`: which real device render the screen sits in (device-art.ts). */
  art?: DeviceArtKey;
  /** Smallest first. */
  sources?: readonly { src: string; width: number }[];
  /** The picture's own size, for its shape. */
  width?: number;
  height?: number;
  place: {
    left?: string;
    right?: string;
    bottom: string;
    /** The Macs are sized by width; everything else by height. */
    height?: string;
    width?: string;
    rotate?: string;
  };
  /** A little darker: a device behind another. */
  behind?: boolean;
  /** `object-position` for a screen that is not the device's shape. */
  position?: string;
};

/** A room for the Mac apps' covers (YamVideo, AgentUX): a warm wall lit from
 *  the top left, and a wooden desk. */
const ROOM_WALL =
  "radial-gradient(circle at 18% 12%, rgb(255 252 244 / 0.9), transparent 48%), linear-gradient(165deg, #f1e7d9 0%, #e4d4bf 100%)";
const ROOM_DESK =
  "repeating-linear-gradient(0deg, rgb(70 40 15 / 0.05) 0 1px, transparent 1px 7px), linear-gradient(180deg, #c19468 0%, #9f7249 100%)";

/** In the order Rahul set (4 November 2026, his second pass): YamDrive,
 *  AgentUX, YamVideo, Trade Lab, YamDraw, then Deriverse. YamDrive leads and
 *  is selected first. Until then Trade Lab led the row. */
export const SHOWCASE_PROJECTS: readonly ShowcaseProject[] = [
  {
    /* The site itself (Rahul, 24 November 2026: "the oldest and always
       improving one"). Its screens are its own past home pages, on an iMac,
       from /portfolio's timeline (src/lib/portfolio-timeline.ts): each was
       captured by running that commit. The count in the status is read off
       the timeline, so it stays right as versions are added. Built with:
       next and @opennextjs/cloudflare in package.json. The `what`, `title`
       and `why` are a draft from his words that day; he has not reworded
       them yet. */
    key: "portfolio",
    /* Newest first (Rahul, 24 November 2026: "keep the latest as first"). */
    screens: [
      { src: "/portfolio/Portfolio/history/2026-11-24-interactive-1440.webp", width: 1440, height: 900, label: "24 Nov · The interactive version, in progress", device: "imac-24", imagePosition: "top", inProgress: true },
      { src: "/portfolio/Portfolio/history/2026-11-03-380bf12-1440.webp", width: 1440, height: 900, label: "3 Nov · One centred column", device: "imac-24", imagePosition: "top" },
      { src: "/portfolio/Portfolio/history/2026-09-25-4283796-1440.webp", width: 1440, height: 900, label: "25 Sep · Four cards", device: "imac-24", imagePosition: "top" },
      { src: "/portfolio/Portfolio/history/2026-08-15-55f0dcf-1440.webp", width: 1440, height: 900, label: "15 Aug · AgentUX alone", device: "imac-24", imagePosition: "top" },
      /* The first build's screen (15 February) came off here (Rahul, 24
         November 2026): it was a starting point, not a page to show. The
         status names the day instead. */
    ],
    name: "Portfolio",
    builtWith: ["nextjs", "cloudflare"],
    status: `Started on **15 February 2026**, with **${HOME_ERAS.filter((era) => era.kind === "built" || era.kind === "shipped" || era.kind === "now").length} versions** of its home page so far.`,
    icon: { src: "/portfolio/Portfolio/portfolio-icon.webp" },
    title: "Always improving.",
    what: "The site you are on, which I design and build myself.",
    why: "A minimal site alone shows less of the craft than the work has, so I keep rebuilding how it shows my work.",
    href: "/portfolio",
    linkLabel: "See how it came together",
    inProgress: true,
    shot: {
      sources: [
        { src: "/portfolio/Portfolio/history/2026-11-27-interactive-720.webp", width: 720 },
        { src: "/portfolio/Portfolio/history/2026-11-27-interactive-1440.webp", width: 1440 },
      ],
      width: 1440,
      height: 900,
      alt: "The interactive version of this site: my name in a selection box on a green cutting mat, \"I design and build fintech products\" and a card to start a conversation, with a coin, a bike key and pins around it.",
      position: "top",
    },
  },
  {
    key: "yamdrive",
    screens: [
      { src: "/portfolio/YamDrive/ios-01-home.webp", width: 828, height: 1800, label: "Home", device: "iphone-17-pro" },
      { src: "/portfolio/YamDrive/ios-02-fuel.webp", width: 828, height: 1800, label: "Fuel", device: "iphone-17-pro" },
      { src: "/portfolio/YamDrive/ios-03-ride.webp", width: 828, height: 1800, label: "Ride", device: "iphone-17-pro" },
      { src: "/portfolio/YamDrive/ios-04-route-map.webp", width: 828, height: 1800, label: "Route map", device: "iphone-17-pro" },
      { src: "/portfolio/YamDrive/ios-05-trip-plan.webp", width: 828, height: 1800, label: "Trip plan", device: "iphone-17-pro" },
    ],
    name: "YamDrive",
    builtWith: ["appStore", "expo", "supabase"],
    status: "Available on the App Store.",
    /* From its App Store listing (4 November 2026); the PNG is in
       portfolio-originals. */
    icon: { src: "/portfolio/YamDrive/yamdrive-icon.webp" },
    title: "Every ride, dialled in.",
    /* The bike's maker by its app icon, as on AgentUX's and Trade Lab's
       lines, and the Apple and Android logos where it said "iPhone", since
       it is for both (Rahul, 21 November 2026). Screen readers hear "An
       iPhone and Android app". */
    what: "An {iphoneAndAndroid} app to track rides and bike health on my {royalEnfield} Hunter 350.",
    why: "Royal Enfield does not support ride tracking or bike health. I have always wanted to work on a B2C app in the automotive sector.",
    href: "/yamdrive",
    linkLabel: "Read about YamDrive",
    /* Rahul's own Hunter 350 at a highway stop, with the app in front of
       it on two iPhones: the route map, then the home screen (Rahul, 4
       November 2026: the one phone screen gave too little idea of what
       YamDrive is). The photo is the one in "On the road" on /yamdrive. */
    shot: {
      sources: [
        { src: "/portfolio/YamDrive/07-hunter-350-1080.webp", width: 1080 },
        { src: "/portfolio/YamDrive/07-hunter-350.webp", width: 2000 },
      ],
      width: 2000,
      height: 1500,
      alt: "My Royal Enfield Hunter 350 at a highway stop at dusk, with YamDrive on two iPhones and an Apple Watch in front of it: a route from Guntur to Vijayawada, the home screen with 31 km/L mileage and a 356 km range, and a free ride on the watch at 12.4 km.",
      position: "24% 60%",
      scene: [
        {
          device: "art",
          art: "iphone-17-pro",
          sources: [
            { src: "/portfolio/YamDrive/ios-01-home-492.webp", width: 492 },
            { src: "/portfolio/YamDrive/ios-01-home.webp", width: 828 },
          ],
          width: 828,
          height: 1800,
          place: { right: "calc(7cqw + 24cqh)", bottom: "13cqh", height: "74cqh" },
          behind: true,
        },
        {
          device: "art",
          art: "iphone-17-pro",
          sources: [
            { src: "/portfolio/YamDrive/ios-04-route-map-492.webp", width: 492 },
            { src: "/portfolio/YamDrive/ios-04-route-map.webp", width: 828 },
          ],
          width: 828,
          height: 1800,
          place: { right: "7cqw", bottom: "8cqh", height: "84cqh" },
        },
        /* The watch app's Free ride screen, from the component canvas's
           Apple Watch view (Rahul, 4 November 2026), in Apple's own Watch
           render. The source is watch-free-ride.png in portfolio-originals. */
        {
          device: "art",
          art: "apple-watch-s11",
          sources: [{ src: "/portfolio/YamDrive/watch-free-ride.webp", width: 490 }],
          width: 490,
          height: 584,
          place: { right: "calc(7cqw + 38cqh)", bottom: "7cqh", height: "50cqh", rotate: "-6deg" },
        },
      ],
    },
  },
  {
    key: "agentux",
    // Captured as a guest at 1100 × 758, 2×, on 14 November 2026.
    // Matched to the iPad screen area; iPadOS remains in progress.
    screens: [
      { src: "/portfolio/AgentUX/guest-ipad/task-editor.webp", width: 2200, height: 1516, label: "Tasks · iPad preview", device: "ipad-pro-11" },
      { src: "/portfolio/AgentUX/guest-ipad/links.webp", width: 2200, height: 1516, label: "Saved links · iPad preview", device: "ipad-pro-11" },
      { src: "/portfolio/AgentUX/guest-ipad/videos.webp", width: 2200, height: 1516, label: "Video references · iPad preview", device: "ipad-pro-11" },
      { src: "/portfolio/AgentUX/guest-ipad/annotations.webp", width: 2200, height: 1516, label: "Screenshot annotations · iPad preview", device: "ipad-pro-11" },
      { src: "/portfolio/AgentUX/guest-ipad/catalogue.webp", width: 2200, height: 1516, label: "Catalogue · iPad preview", device: "ipad-pro-11" },
    ],
    name: "AgentUX",
    builtWith: ["safariWebExtension", "iosAndIpados", "supabase", "cloudflare"],
    /* 540 merged PRs across AgentUX-Catalogue (494) and AgentUX-iOS-App (46),
       all Rahul's, counted on GitHub on 12 November 2026; his three designers
       use it every day. The word joiners (U+2060) round the hyphen keep
       "in-house" from breaking across lines when the paragraph balances. */
    status: "Used in⁠-⁠house by **3 designers**, with **500+ PRs** merged.",
    icon: { src: "/logos/AgentUX.svg" },
    /* AgentUX's blue: its in-app accent (the Create task button in the
       captures), close to the logo's #6C77F1. White text on it is 4.6:1;
       on the logo's blue it would be about 3.8:1 (21 November 2026). */
    accent: { color: "#6365EF", ink: "#ffffff" },
    title: "Every reference, captured.",
    /* One line that says what it is, by the two products a designer already
       knows (Rahul, 21 November 2026: "baby of Mobbin & Linear"). Each name
       has its logo before it, since people may know them by the logo, and a
       baby emoji goes before "baby" (Rahul, same day). It pairs with
       /agentux's "Mobbin stops at the screenshot. Linear stops at the
       ticket." From 19 November it was "Every reference, one prompt away.",
       an Apple-style line ("1,000 songs in your pocket"); before that, "A
       shared workspace where designers and AI agents find research and turn
       it into tasks." */
    what: "The 👶 baby of {mobbin} and {linear}.",
    why: "Mobbin stops at the screenshot. I keep the labels and reasoning beside each screen, so I find them again.",
    href: "/agentux",
    linkLabel: "Read about AgentUX",
    /* The catalogue on a MacBook, the capture /agentux uses, in the same
       room as YamVideo: a warm wall with sticky notes on it and a wooden
       desk. Only the MacBook, in the centre (Rahul, 4 November 2026: no
       iPhone). */
    shot: {
      alt: "AgentUX on a MacBook: the catalogue of labelled product screens.",
      backdrop: ROOM_WALL,
      desk: ROOM_DESK,
      scene: [
        /* Sticky notes on the wall behind, naming kinds of screens. */
        {
          device: "notes",
          place: { left: "5cqw", bottom: "76cqh", width: "min(32cqw, 44cqh)" },
        },
        {
          device: "framed",
          sources: [
            { src: "/portfolio/AgentUX/AgentUX-Macbook-1080.webp", width: 1080 },
            { src: "/portfolio/AgentUX/AgentUX-Macbook.webp", width: 2823 },
          ],
          width: 2823,
          height: 1719,
          /* Centred: the MacBook is 2823 / 1719 as wide as it is tall. */
          place: { left: "calc(50% - 50.9cqh)", bottom: "12cqh", height: "62cqh" },
        },
      ],
    },
  },
  {
    key: "yamvideo",
    name: "YamVideo",
    builtWith: ["macos", "swift", "ffmpeg"],
    icon: { src: "/portfolio/YamVideo/yamvideo-icon.webp" },
    title: "A Mac editor for screen recordings.",
    what: "A native Mac editor for screen recordings: cut mistakes, reorder sections, crop and blur, add smooth zooms, and export MP4, GIF or WebP.",
    why: "I make my videos with it. It transcribes on my Mac, cuts the pauses and stumbles, and makes the captions.",
    href: "/yamvideo",
    linkLabel: "Read about YamVideo",
    /* The Studio on an iMac in a room: a warm wall and a wooden desk, the
       iMac large and in the centre (Rahul, 4 November 2026: not dark, a
       room, and no camera beside it). */
    shot: {
      alt: "YamVideo's Studio on an iMac: a video with its timeline under it.",
      backdrop: ROOM_WALL,
      desk: ROOM_DESK,
      scene: [
        {
          device: "art",
          art: "imac-24",
          sources: [
            { src: "/portfolio/YamVideo/studio-1536.webp", width: 1536 },
            { src: "/portfolio/YamVideo/studio.webp", width: 2880 },
          ],
          width: 2880,
          height: 1699,
          position: "0% 0%",
          place: { left: "calc(50% - min(40cqw, 48cqh))", bottom: "9cqh", width: "min(80cqw, 96cqh)" },
        },
      ],
    },
  },
  {
    key: "tradelab",
    // The four feature screens, captured from the live app on 20 November
    // 2026 at the iPad Pro 12.9's own size (1366 by 1024 at 2x), so the
    // frame shows each whole instead of cropping the sides of a 16:10 shot
    // (Rahul: the clipping showed once the cards grew). Set up as a returning
    // guest sees it: live data on, tips dismissed, the Ask chat minimised.
    // The backtest is the seed strategy on BTC, 1D, its best of nine runs.
    // The phone is Rahul's existing 10a capture.
    screens: [
      { src: "/portfolio/Trade Lab/features/agentic-trading.webp", width: 2048, height: 1536, label: "Agent tools", device: "ipad-pro-12-9" },
      { src: "/portfolio/Trade Lab/features/risk-tooling.webp", width: 2048, height: 1536, label: "Risk controls", device: "ipad-pro-12-9" },
      { src: "/portfolio/Trade Lab/features/strategy-canvas.webp", width: 2048, height: 1536, label: "Strategy canvas", device: "ipad-pro-12-9" },
      { src: "/portfolio/Trade Lab/features/custom-workspace.webp", width: 2048, height: 1536, label: "Custom workspace", device: "ipad-pro-12-9" },
      { src: "/portfolio/Trade Lab/typed-order-pixel.webp", width: 1080, height: 2424, label: "Typed order · Pixel 10a", device: "pixel-10a" },
    ],
    name: "Trade Lab",
    builtWith: ["nextjs", "supabase", "mcp"],
    status: "Experimental.",
    icon: { src: "/logos/TradeLab.svg" },
    /* Trade Lab's yellow, the accent in its own interface: the most common
       accent pixel in its feature captures (21 November 2026). Dark text on
       it, about 11:1. */
    accent: { color: "#FCD435", ink: "#1b1f24" },
    title: "An exchange, rehearsed.",
    /* The same shape as AgentUX's (Rahul, 21 November 2026): three products,
       each by its app icon and its name. It was "A sandbox where I test
       trading, sign-in and other interactions for a financial product." */
    what: "The 👶 baby of {binance}, {wealthsimple} and {clashOfClans}.",
    why: "I pressure-test the patterns here, outside production, before they ship.",
    href: "/trade-lab",
    linkLabel: "Read about Trade Lab",
    /* The terminal on a MacBook and the typed order on a Pixel 10a, the
       phone Rahul recorded the clip on (Rahul, 4 November 2026). The phone
       frame is a frame from that clip (typed-order-pixel.png in
       portfolio-originals). */
    /* On a desk: the terminal full screen on a plain monitor, a coffee
       mug with steam rising, and the typed order on the Pixel Rahul
       recorded on, in Google's own device art (Rahul, 4 November 2026). A
       plain monitor, not a MacBook: Apple's licence does not cover web
       apps. */
    shot: {
      alt: "Trade Lab on a desk: the futures terminal full screen on a monitor, a mug of coffee, and a Pixel phone where typing \"long eth for 200 at 10x\" fills in the order.",
      backdrop: "linear-gradient(160deg, #eef1f5 0%, #d6dce4 100%)",
      desk: "linear-gradient(180deg, #c3cad4 0%, #aeb6c2 100%)",
      scene: [
        {
          device: "monitor",
          url: "tradelab.defitriangle.xyz",
          sources: [
            { src: "/portfolio/Trade Lab/futures-terminal-1080.webp", width: 1080 },
            { src: "/portfolio/Trade Lab/futures-terminal.webp", width: 3024 },
          ],
          width: 3024,
          height: 1898,
          place: { left: "7cqw", bottom: "15cqh", width: "min(72cqw, 104cqh)" },
        },
        {
          device: "mug",
          place: { left: "3cqw", bottom: "6cqh", width: "min(15cqw, 22cqh)" },
        },
        {
          device: "art",
          art: "pixel-9a",
          sources: [
            { src: "/portfolio/Trade Lab/typed-order-pixel-492.webp", width: 492 },
            { src: "/portfolio/Trade Lab/typed-order-pixel.webp", width: 1080 },
          ],
          width: 1080,
          height: 2424,
          place: { right: "5cqw", bottom: "7cqh", height: "min(44cqh, 30cqw)" },
        },
      ],
    },
  },
  {
    key: "yamdraw",
    name: "YamDraw",
    builtWith: ["ipados", "swift"],
    /* Its mark in the app's own launcher is a plain coral tile, #EB534E,
       sampled from app-01-launcher (4 November 2026). */
    icon: { src: "/portfolio/YamDraw/yamdraw-icon.webp" },
    /* Only what it is (Rahul, 5 November 2026). All six products' words share
       one cell, so the panel takes the height of the longest; YamDraw's
       three blocks (what, why, and where it stands) set the card's size for
       every product. Its "why" and its in-progress note stay on /yamvideo. */
    title: "Diagrams, by hand.",
    what: "An iPad app for marking things up, where the canvas and the screen recording are the app, not two things to set up first.",
    href: "/yamvideo#yamdraw",
    linkLabel: "Read about YamDraw",
    /* An iPad marking up a web page, with an Apple Pencil, on YamDraw's
       coral. Rahul, 4 November 2026. */
    shot: {
      alt: "YamDraw on an iPad, marking up a web page with the pen tools, an Apple Pencil beside it.",
      backdrop:
        "radial-gradient(circle at 28% 18%, #ff8f80 0%, #eb534e 52%, #c63e39 100%)",
      scene: [
        {
          device: "art",
          art: "ipad-pro-11",
          sources: [
            { src: "/portfolio/YamDraw/app-02-web-page-1080.webp", width: 1080 },
            { src: "/portfolio/YamDraw/app-02-web-page.webp", width: 2360 },
          ],
          width: 2360,
          height: 1640,
          place: { left: "6cqw", bottom: "12cqh", height: "76cqh" },
        },
        {
          device: "pencil",
          place: { right: "4cqw", bottom: "36cqh", width: "58cqh", rotate: "-28deg" },
        },
      ],
    },
  },
  {
    key: "deriverse",
    name: "Deriverse",
    builtWith: ["solana", "nextjs", "superteam"],
    status: "Public bounty.",
    icon: { src: "/logos/Deriverse.svg" },
    title: "A trading analytics dashboard.",
    what: "A trading analytics dashboard with a journal and portfolio analysis, built for the Deriverse Superteam bounty.",
    why: "To turn a trading brief into a shipped, data-dense product, not a mockup. It placed 2nd.",
    href: "/deriverse",
    linkLabel: "Read about Deriverse",
    /* On a desk: the Journal full screen on a plain monitor, on the live
       app's mock data, and a paper journal with a pen, since Deriverse is a
       trading journal (Rahul, 4 November 2026). A light room, as on the
       other covers: a wall in a pale tint of Deriverse's teal, lit from the
       top right, and a light oak desk. It was dark teal and navy until
       then. */
    shot: {
      alt: "Deriverse Journal full screen on a monitor, on its mock data: PnL Analysis with a total PnL of +$76,952.28 and a max drawdown of -$1,200.00. A notebook and a pen lie on the desk.",
      backdrop:
        "radial-gradient(circle at 78% 10%, rgb(255 255 255 / 0.85), transparent 50%), linear-gradient(165deg, #e9f3f3 0%, #cfe3e4 100%)",
      desk: "repeating-linear-gradient(0deg, rgb(80 55 25 / 0.045) 0 1px, transparent 1px 7px), linear-gradient(180deg, #dcc7a8 0%, #c4aa86 100%)",
      scene: [
        {
          device: "monitor",
          url: "deriverse.defitriangle.xyz",
          sources: [{ src: "/portfolio/Deriverse/deriverse-analytics-mock.webp", width: 800 }],
          width: 800,
          height: 519,
          place: { left: "calc(50% - min(33cqw, 46cqh))", bottom: "16cqh", width: "min(66cqw, 92cqh)" },
        },
        {
          device: "journal",
          place: { right: "4cqw", bottom: "4cqh", width: "min(40cqw, 56cqh)" },
        },
      ],
    },
  },
];

/** The product shown first: the first icon in the row, now the Portfolio
 *  (24 November 2026). It was AgentUX from 18 November, and YamDrive from 4
 *  November for its App Store launch, which opened the page on the middle
 *  icon. */
export const SHOWCASE_DEFAULT: ShowcaseKey = "portfolio";
