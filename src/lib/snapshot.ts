import { cvData, type Industry } from "./cv-data";

/**
 * The "snapshot" panel on the 404 page.
 *
 * This replaces a slide from an old intro deck. That slide carried figures the
 * site could not back up ($500K ARR, $3.5M valuation, 65 NPS, 35+ projects) and
 * two that contradicted it outright: "5+ years" and "3.4+ years of design
 * leadership", against the six years and the July 2025 lead role stated in
 * `cv-data.ts`. A deck is presented once to one room; a page sits next to /cv,
 * /wiki and /llms.txt permanently, and a reader who opens two of them notices a
 * number that moved. So every figure below is one the rest of the site already
 * states, and the soft ones were dropped rather than restated.
 *
 * Certifications, contact and location are read straight off `cvData` rather
 * than retyped, so they cannot drift. The counters are literals only because
 * `cvData` states them inside prose summaries rather than as fields; each one
 * cites where it is corroborated. Lifting them into `cvData` as real fields is
 * the better end state, and is left alone here because /cv was rebuilt twice
 * this week and this is a 404 page, not a reason to restructure the CV.
 */

export type SnapshotStat = {
  /** The figure itself. Kept short: this is read at a glance, not studied. */
  value: string;
  label: string;
  /** Optional second line, for the detail that makes the figure mean something. */
  note?: string;
};

export const snapshotStats: SnapshotStat[] = [
  {
    value: "2019",
    label: "Designing since",
    note: "Six years across crypto, B2B SaaS and healthcare",
  },
  {
    /* cv-data.ts summary: "I lead a 3 designer team at Equicomtech". The five
       mentored before that is Rahul's own account and is not stated elsewhere
       on the site, so it is the one figure here without a second source. */
    value: "3",
    label: "Designers led",
    note: "Five more mentored before them",
  },
  {
    /* cv-data.ts: "11 bounty wins, 2,630 USD from 47 submissions".
       The submission count is deliberately not shown. It invites the reader to
       divide, and a hit rate is a worse thing to hand them than the earnings,
       which is what a win is actually worth. */
    value: "11",
    label: "Bounty wins",
    note: "2,630 USD earned on Superteam",
  },
  {
    /* Counted from `industries` across workAtlasArtifacts: AI, Community,
       Crypto, EdTech, Fintech, Fitness, Gaming, Healthcare, OEM. Music is in
       the WorkIndustry union but no artifact uses it, so it is not counted. */
    value: "9",
    label: "Sectors shipped in",
    note: "Crypto, fintech, healthcare, EdTech, gaming and more",
  },
  {
    /* 137 as of 2026-07-30, per the comment in agentux-case-study.ts, which is
       the only place on this site that records where the number came from. The
       note carries the framing /agentux already uses, where Mobbin "stops at
       the screenshot". */
    value: "137",
    label: "AgentUX releases",
    note: "My own product, a Mobbin alternative for crypto",
  },
];

/** Straight from the CV, so the two can never disagree. */
export const snapshotCertifications = cvData.certifications;

/**
 * Every way in, each copyable. Read off `cvData.contact` rather than retyped.
 *
 * Phone is included here and nowhere else on the public site. It is already in
 * the resume PDFs this same page hands out, so the page is not exposing anything
 * the download does not, but it is worth knowing it is here.
 */
export const snapshotContact = {
  location: cvData.location,
  entries: [
    { label: "Email", value: cvData.contact.email, href: `mailto:${cvData.contact.email}` },
    { label: "Phone", value: cvData.contact.phone, href: `tel:${cvData.contact.phone.replace(/\s+/g, "")}` },
    { label: "Site", value: cvData.contact.website, href: cvData.contact.websiteUrl },
    { label: "LinkedIn", value: cvData.contact.linkedin, href: cvData.contact.linkedinUrl },
    { label: "GitHub", value: cvData.contact.github, href: cvData.contact.githubUrl },
    { label: "Superteam", value: cvData.contact.superteam, href: cvData.contact.superteamUrl },
  ],
};

/**
 * The three sectors, mirroring the three CV variants exactly.
 *
 * Not the nine industries in `work-atlas.ts`: nine cards is a list to get
 * through, and the three that matter are the three Rahul actually cuts a resume
 * for. Because they are the same three, each card carries its own download, and
 * the reader answers one question, "which of these are you", instead of two.
 *
 * The title is read off `cvData.title`, so a renamed role changes in one place.
 * Each line is compressed from the matching `cvData.summary` entry and claims
 * nothing that summary does not.
 */
export type SnapshotSector = {
  industry: Industry;
  line: string;
};

export const snapshotSectors: SnapshotSector[] = [
  {
    industry: "fintech",
    line: "Leading design on a crypto trading platform and shipping the prototypes in code.",
  },
  {
    industry: "ai",
    line: "AgentUX, serving design research to people and AI agents over REST and MCP.",
  },
  {
    industry: "b2b",
    line: "Sole designer across four products and a dashboard at Entytle. Built the design system at Equicomtech.",
  },
];

export function sectorTitle(industry: Industry): string {
  return cvData.title[industry];
}
