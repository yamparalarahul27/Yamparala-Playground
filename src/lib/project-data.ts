export type Annotation = {
  label: string;
  description: string;
};

export type ThemedImage = {
  src: string;
  width: number;
  height: number;
};

export type StoryImage = {
  src: string;
  alt: string;
  title: string;
  description?: string;
};

export type StoryChapter = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  layout?: "sequence" | "timeline" | "compact";
  collapsed?: boolean;
  images: StoryImage[];
};

export type GalleryImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type Stage = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  themeImages?: Partial<Record<"light" | "dark", ThemedImage>>;
  /** Additional images shown as a scrollable gallery below the hero */
  gallery?: Array<string | GalleryImage>;
  /** Curated chapters used when a stage needs a longer product-design narrative */
  story?: StoryChapter[];
  annotations: Annotation[];
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  company: string;
  stageCount: number;
  backHref: string;
  fullStudyHref?: string;
  stages: Stage[];
};

const pubkey: Project = {
  slug: "pubkey",
  title: "Revamping Opensource Discord Verification",
  subtitle: "UI Revamp · Visual Design",
  company: "PubKey",
  stageCount: 7,
  backHref: "/wiki",
  stages: [
    {
      id: "before",
      title: "Before: the earlier revamp",
      subtitle: "The first visual pass",
      description:
        "The first revamp established Pubkey's dark product language across authentication and community discovery. The newer pass tightens the same surfaces with clearer hierarchy, spacing, and operational context.",
      image: "/portfolio/Pubkey/old-ui/old-auth.webp",
      gallery: [
        "/portfolio/Pubkey/old-ui/old-profile-communities.webp",
      ],
      annotations: [
        { label: "Auth landing", description: "A branded Discord sign-in surface built around one primary action" },
        { label: "Discovery", description: "Search and community cards gave members a clear first destination" },
        { label: "Next pass", description: "The improved UI sharpens hierarchy without replacing the core product language" },
      ],
    },
    {
      id: "new-landing",
      title: "New landing: verification, plainly stated",
      subtitle: "Marketing-grade auth surface",
      description:
        "A community-branded entry point: PubKey's tagline (\"Free and Open Source Discord verification on Solana\"), a single primary action (Sign in with Discord), and quiet visual texture flanking the card. When a community customises their login background, the surface picks it up, so IslandDAO's auth feels like IslandDAO, not a generic SSO page.",
      image: "/portfolio/Pubkey/new-ui/login.png",
      annotations: [
        { label: "One primary action", description: "Sign in with Discord is the only CTA. No nav, no clutter, no decision fatigue" },
        { label: "Community-branded", description: "The background swaps in per-community to make each verification surface feel native" },
        { label: "Plain-language tagline", description: "\"Free and Open Source\" up front, signals trust before the user clicks" },
      ],
    },
    {
      id: "community-discovery",
      title: "Community discovery",
      subtitle: "Where members start",
      description:
        "User-facing welcome flow with an Available Communities grid: EpicentralDAO, SageDAO, TensorDAO, MonkeDAO, RealmsDAO, JitoDAO, BonkDAO, IslandDAO, ScribbleDAO, SuperteamDAO. Search at the top, browse below. New users see a populated dashboard from the first session, not an empty state.",
      image: "/portfolio/Pubkey/new-ui/communities.png",
      annotations: [
        { label: "Welcome line", description: "Personalised greeting paired with the action prompt: Discover, Join and Manage Communities" },
        { label: "Logo-led cards", description: "Each community lands as a logo + name, the visual primary, not a text list" },
        { label: "Search first", description: "Search bar sits above the grid so discovery scales as more DAOs onboard" },
      ],
    },
    {
      id: "admin-dashboard",
      title: "Admin Dashboard: the home view",
      subtitle: "At-a-glance state for community managers",
      description:
        "Three columns at a glance for an IslandDAO admin: Roles (token-gated requirements and what the admin currently holds), Assets (NFTs and ISLAND tokens), and Bots & Server (Pubkey bot status and connected Discord servers). Settings and the Debug Data panel sit one click away: power tools without cluttering the daily view.",
      image: "/portfolio/Pubkey/new-ui/dashboard.png",
      gallery: [
        "/portfolio/Pubkey/new-ui/discord-server.png",
        "/portfolio/Pubkey/new-ui/dev-logs.png",
      ],
      annotations: [
        { label: "Three-column scan", description: "Roles, Assets, Bots & Server: admin sees their entire community surface at a glance" },
        { label: "Settings, two tabs deep", description: "Basic (logo, name, sub-heading) + Social (URLs) live behind a Settings tab, out of the daily flow" },
        { label: "Debug as a power tool", description: "Show Debug Data exposes raw JSON for the community config, available when needed and out of sight when not" },
      ],
    },
    {
      id: "roles-members",
      title: "Roles, Permissions & Members",
      subtitle: "Token-gated access, with safeguards",
      description:
        "Role creation runs as a 4-step accordion: Name → Condition Type → Condition Configuration → Confirm. Conditions validate non-fungible asset ownership on Solana (Deanlist with a min/max amount); permissions then map to a Discord server and role. The Members tab is the directory and the moderation surface, including a destructive Delete-user dialog with explicit \"This action is irreversible\" copy.",
      image: "/portfolio/Pubkey/new-ui/permissions.png",
      gallery: [
        "/portfolio/Pubkey/new-ui/logs.png",
      ],
      annotations: [
        { label: "4-step accordion", description: "Each stage validates before the next opens, fewer wrong-shape roles in production" },
        { label: "Destructive confirmation", description: "Delete dialog spells out irreversibility with a labeled Yes, Delete / No, Cancel pair" },
        { label: "Activity logs", description: "DL Token Holder events listed with Level + User filters and a per-row Debug option" },
      ],
    },
    {
      id: "collection",
      title: "Collection: the NFT grid",
      subtitle: "Browse, filter, and curate at scale",
      description:
        "Dense, filterable NFT collection for a community's holdings. Density toggles at 4×, 8×, and 12× let a moderator scan a thousand items as fast as a casual browser inspects ten. Trait filter covers Colour, Animal, Background, Accessories, and One-of-One counts; Owner filter pastes an address. Criteria view defines what the community surfaces: multiple cards (Deanlist, PERK, Test PERK) with admin-managed visibility.",
      image: "/portfolio/Pubkey/new-ui/collection.png",
      gallery: [
        "/portfolio/Pubkey/new-ui/trait-filter.png",
        "/portfolio/Pubkey/new-ui/toast.png",
      ],
      annotations: [
        { label: "4× / 8× / 12× density", description: "Toggle grid density without changing the page: same data, different lens" },
        { label: "Trait & Owner filters", description: "Two filter shapes side by side: one by token attributes, one by holder address" },
        { label: "Toast system", description: "Error / Success / Warning / generic toast variants for transaction and curation feedback" },
      ],
    },
    {
      id: "nft-detail",
      title: "NFT detail: owner, traits, on-chain",
      subtitle: "Everything about one token, one screen",
      description:
        "Per-NFT detail page (PERK #536 shown): owner profile up top, four traits in a row (Animal: GOAT 7%, Colour: Black 45%, Accessories: Hunter Hat 7%, Background: Sunset 39%), on-chain details (Asset ID, Collection address, Royalties), Plugin Details for Asset and Collection, and JSON metadata URL. A horizontal gallery strip at the bottom lets the user navigate to neighbouring tokens without leaving the detail context.",
      image: "/portfolio/Pubkey/new-ui/nft-detail.png",
      annotations: [
        { label: "Owner-first card", description: "Owner profile is the top-right of the page; verifying \"who holds this\" is the highest-signal question" },
        { label: "Trait rarity inline", description: "Each trait label sits next to its rarity % so the value of an NFT is legible at a glance" },
        { label: "Neighbour navigation", description: "Bottom strip = related tokens in the same collection, fast lateral movement without breadcrumbs" },
      ],
    },
  ],
};

const projects: Record<string, Project> = {
  pubkey,
};

export function getProject(slug: string): Project | undefined {
  return projects[slug];
}

export function getAllProjectSlugs(): string[] {
  return Object.keys(projects);
}
