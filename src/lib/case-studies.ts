import { ENTYTLE_META } from "./entytle-meta";
import { SYNCLO_META } from "./synclo-meta";

/**
 * Every long-form case study on the site, in one list: the /case-studies page,
 * its structured data, the "Case studies" section of /llms.txt and the Ask
 * answer all read from here, so a new study shows up everywhere at once.
 *
 * Added on 17 October 2026 after Rahul found that AI search tools (Perplexity,
 * ChatGPT search) reported no case studies on the site: nothing was titled
 * "case study", nothing listed them, and the home page linked none. Each line
 * below is taken from the study's own page (its description) and the CV (role
 * and years); add no fact here that the study's page does not state.
 */

export type CaseStudyEntry = {
  href: string;
  /** The study's name as the card shows it. */
  title: string;
  /** The page title search engines show, which says "case study". */
  seoTitle: string;
  company: string;
  period?: string;
  role: string;
  sector: string;
  summary: string;
  /** Full text as Markdown, where the study has it. */
  markdown?: string;
  image: { src: string; alt: string; ratio: string; device: "tablet" | "laptop" };
};

export const CASE_STUDIES: CaseStudyEntry[] = [
  {
    href: SYNCLO_META.canonicalPath,
    title: "Synclo",
    seoTitle: "Synclo case study: a healthcare product suite",
    company: SYNCLO_META.company,
    period: SYNCLO_META.period,
    role: "The only designer, as an individual contributor",
    sector: "Healthcare",
    summary: SYNCLO_META.summary,
    markdown: SYNCLO_META.markdownPath,
    image: {
      src: "/portfolio/Synclo/QMS/Screens/01-home.webp",
      alt: "Synclo QMS home on iPad, showing patients registered, patients in the queue and average waiting time above consultation and patient-engagement panels",
      ratio: "2392 / 1712",
      device: "tablet",
    },
  },
  {
    href: ENTYTLE_META.canonicalPath,
    title: "Entytle",
    seoTitle: "Entytle case study: B2B SaaS for industrial OEMs",
    company: ENTYTLE_META.company,
    period: ENTYTLE_META.period,
    role: "The only designer, for two years",
    sector: "Industrial OEM, B2B SaaS",
    summary: ENTYTLE_META.summary,
    markdown: ENTYTLE_META.markdownPath,
    image: {
      src: "/portfolio/Entytle/Executive Dashboard/Shipped/dashboard-resting.webp",
      alt: "The Insyghts dashboard at rest, showing a territory and date filter above Sales Overview cards, an Opportunities Overview with propensity groupings, and opportunity trend and stage distribution charts",
      ratio: "1600 / 1066",
      device: "laptop",
    },
  },
  {
    href: "/password-ux",
    title: "Password creation UX",
    seoTitle: "Password creation UX case study",
    company: "Entytle",
    role: "The only designer",
    sector: "B2B SaaS",
    summary:
      "A focused Entytle case study on password creation UX for B2B onboarding: live validation, clearer requirements, show-password behavior, and strength feedback.",
    image: {
      src: "/portfolio/Entytle/Password Creation UX/showing-requirements.webp",
      alt: "Password requirements shown as a visible list under the password field",
      ratio: "822 / 510",
      device: "laptop",
    },
  },
  {
    href: "/pubkey",
    title: "Pubkey",
    seoTitle: "Pubkey case study: Discord verification UI on Solana",
    company: "Pubkey",
    period: "2024",
    role: "UX design engineer, on contract",
    sector: "Web3",
    summary:
      "A UI revamp for open-source Discord verification on Solana, spanning community operations, permissions, collections, and NFT ownership.",
    image: {
      src: "/portfolio/Pubkey/new-ui/communities.png",
      alt: "The revamped Pubkey communities screen",
      ratio: "1512 / 982",
      device: "laptop",
    },
  },
];

export const caseStudyByHref = (href: string) => CASE_STUDIES.find((c) => c.href === href);

const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.hirahul.xyz").replace(/\/$/, "");
const PERSON = { "@id": `${SITE}/#person`, "@type": "Person", name: "Yamparala Rahul" };

/**
 * schema.org markup for one study, as an Article written by the site's Person
 * (the layout publishes that Person with the same @id). Only fields the page
 * itself shows: headline, summary, author, image, the company it is about.
 */
export function caseStudyJsonLd(entry: CaseStudyEntry, dates?: { published: string; modified: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE}${entry.href}#case-study`,
    headline: entry.seoTitle,
    name: entry.seoTitle,
    description: entry.summary,
    url: `${SITE}${entry.href}`,
    mainEntityOfPage: `${SITE}${entry.href}`,
    image: `${SITE}${encodeURI(entry.image.src)}`,
    author: PERSON,
    genre: "Case study",
    keywords: ["case study", "UX case study", "product design", entry.sector, entry.company],
    about: { "@type": "Organization", name: entry.company },
    isPartOf: { "@type": "CollectionPage", "@id": `${SITE}/case-studies`, name: "Case studies" },
    ...(entry.markdown ? { encoding: { "@type": "MediaObject", encodingFormat: "text/markdown", contentUrl: `${SITE}${entry.markdown}` } } : {}),
    ...(dates ? { datePublished: dates.published, dateModified: dates.modified } : {}),
  };
}

/** The /case-studies page as a CollectionPage holding an ordered list of the studies. */
export function caseStudiesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE}/case-studies`,
    name: "Case studies by Yamparala Rahul",
    url: `${SITE}/case-studies`,
    author: PERSON,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: CASE_STUDIES.length,
      itemListElement: CASE_STUDIES.map((entry, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE}${entry.href}`,
        name: entry.seoTitle,
        description: entry.summary,
      })),
    },
  };
}
