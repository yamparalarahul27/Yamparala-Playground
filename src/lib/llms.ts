// AI-agent context generators. `/llms.txt` (concise index) and `/llms-full.txt`
// (full career context) are built from the same data files the human site uses
// — cv-data, rahul-index, blog, project-data — so they never drift. The
// Person JSON-LD below is built from the same source and injected in the layout.
//
// Convention reference: https://llmstxt.org

import { cvData } from "./cv-data";
import { hireProfile, rahulProfile } from "./rahul-index";
import { getAllProjectSlugs, getProject } from "./project-data";
import { CASE_STUDIES } from "./case-studies";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.hirahul.xyz").replace(/\/$/, "");

const url = (path: string) => `${SITE}${path}`;

const X_URL = "https://x.com/yamparalarahul1";

/** Concise `/llms.txt` — identity + curated links, per the llms.txt convention. */
export function buildLlmsIndex(): string {
  const pages: [string, string, string][] = [
    ["Home", "/", "Landing, bio and selected projects"],
    ["CV", "/cv", "Resume, tailorable by sector"],
    ["Wiki", "/wiki", "Full autobiographical career wiki"],
    ["Working agreement for AI agents", "/md", `How I work with AI coding agents: rules, conventions, motion, prompts and toolkit. Whole page as Markdown: ${url("/md.md")}`],
    ["Videos", "/videos", "Talks, teardowns, and build walkthroughs"],
    ["AgentUX", "/agentux", "Shared design reference library for designers and AI agents, public with guest mode"],
    ["AgentUX AI access", "/agentux/ai", "REST, MCP, human-reviewed metadata, and revocable agent access"],
    ["AgentUX interaction design", "/agentux/design", "Motion, multilingual details, sound, haptics, and interaction feedback"],
    ["AgentUX team UX", "/agentux/ux", "Capture, retrieval, discussion, and public sharing workflows"],
    ["AgentUX architecture", "/agentux/architecture", "Shared product architecture across web, mobile, Telegram, browser capture, and AI agents"],
    ["AgentUX iOS app", "/agentux/ios", "Native iOS client on TestFlight: share-sheet capture into the shared catalogue, built on iOS 26"],
    ["Trade Lab", "/trade-lab", "Live sandbox of a financial product: terminal, auth flows, and interaction patterns pressure-tested in code"],
    ["NDA access", "/nda", "Access gate for current employer work that is protected by confidentiality obligations"],
    ["Chessmate", "/chessmate", "Brand identity project for a Solana-based chess playing platform"],
    ["Carrot DeFi", "/carrot-defi", "Archived bounty submission and DeFi learning artifact"],
    ["Deriverse", "/deriverse", "Superteam-winning trading journal"],
    ["Password UX", "/password-ux", "B2B password creation UX study with live validation demo"],
    ["Pubkey", "/pubkey", "Solana Discord verification UI revamp"],
  ];

  const L: string[] = [];
  L.push(`# ${rahulProfile.name}, UX Design Engineer`);
  L.push("");
  L.push(`> ${hireProfile.positioning}`);
  L.push("");
  L.push(
    "Structured context for AI agents about Yamparala Rahul (also written Rahul Yamparala): a UX design engineer with 6 years across Fintech/Web3, B2B SaaS, and Healthcare, currently Design Lead at Equicom Technologies. Current employer artifacts are protected by NDA and not public. For the complete career, projects, and writing in one document, read the full-context file.",
  );
  L.push("");
  L.push("## Canonical domain");
  L.push("- Canonical portfolio: https://www.hirahul.xyz");
  L.push("- Previous portfolio domain: yamparala.design is retired and should not be treated as the current site.");
  L.push("- Bare hirahul.xyz should resolve or redirect to https://www.hirahul.xyz when DNS is configured.");
  L.push("");
  L.push("## Full context");
  L.push(`- [Full career context](${url("/llms-full.txt")}): career history, projects, and writing in one plain-text file.`);
  L.push("");
  L.push("## Approach");
  L.push(`- ${hireProfile.methodology}`);
  L.push(`- Open to: ${hireProfile.openTo.roles} ${hireProfile.openTo.location}`);
  L.push("");
  /* Case studies first among the pages: AI search tools were telling people
     the site had none (17 October 2026), so the list is named for what it is. */
  L.push("## Case studies");
  L.push(`- [All case studies](${url("/case-studies")}): every long-form case study in one list`);
  for (const c of CASE_STUDIES) {
    const md = c.markdown ? ` Full text as Markdown: ${url(c.markdown)}` : "";
    L.push(`- [${c.seoTitle}](${url(c.href)}): ${c.sector}, ${c.company}${c.period ? `, ${c.period}` : ""}. ${c.role}. ${c.summary}${md}`);
  }
  L.push("");
  L.push("## Key pages");
  for (const [name, path, note] of pages) L.push(`- [${name}](${url(path)}): ${note}`);
  L.push("");
  L.push("## Contact");
  L.push(`- Pronouns: ${cvData.pronouns}`);
  L.push(`- Email: ${cvData.contact.email}`);
  L.push(`- LinkedIn: https://${cvData.contact.linkedin}`);
  L.push(`- X: ${X_URL}`);
  L.push("");
  return L.join("\n");
}

/** Full `/llms-full.txt` — the entire career context inlined from the data files. */
export function buildLlmsFull(): string {
  const L: string[] = [];
  L.push(`# ${cvData.name}, Full Career Context`);
  L.push("");
  L.push(`Design engineer · ${cvData.contact.website}. Pronouns ${cvData.pronouns}. Structured career context for AI agents. Also written "Rahul Yamparala".`);
  L.push("");

  L.push("## Positioning");
  L.push(hireProfile.positioning);
  L.push("");
  L.push(`Methodology: ${hireProfile.methodology}`);
  L.push("");
  L.push("By domain:");
  L.push(`- Fintech / Web3: ${cvData.summary.fintech}`);
  L.push(`- B2B SaaS: ${cvData.summary.b2b}`);
  L.push(`- AI / Platform: ${cvData.summary.ai}`);
  L.push("");
  L.push(`Open to: ${hireProfile.openTo.roles} ${hireProfile.openTo.location}`);
  L.push("");

  L.push("## Experience");
  for (const e of cvData.experience) {
    L.push(`### ${e.company}, ${e.role}`);
    L.push(`${e.period} · ${e.location}`);
    if (e.context) L.push(e.context);
    for (const b of e.bullets) L.push(`- ${b}`);
    L.push("");
  }

  L.push("## Skills");
  for (const s of cvData.skills) L.push(`- ${s.category}: ${s.items.join(", ")}`);
  L.push("");

  L.push("## Education");
  for (const ed of cvData.education)
    L.push(`- ${ed.degree}, ${ed.institution}${ed.note ? `. ${ed.note}` : ""}`);
  L.push("");

  L.push("## Certifications");
  for (const c of cvData.certifications) L.push(`- ${c.name}, ${c.issuer}`);
  L.push("");

  L.push("## Community");
  for (const c of cvData.community)
    L.push(`- ${c.name}, ${c.role}${c.href ? `, https://${c.href}` : ""}`);
  L.push("");

  L.push("## Case studies");
  for (const slug of getAllProjectSlugs()) {
    const p = getProject(slug);
    if (!p) continue;
    L.push(`### ${p.title}, ${p.company} (${url(`/${slug}`)})`);
    L.push(p.subtitle);
    for (const st of p.stages) L.push(`- ${st.title}: ${st.description}`);
    L.push("");
  }

  for (const c of CASE_STUDIES) {
    if (getAllProjectSlugs().some((slug) => c.href === `/${slug}`)) continue;
    L.push(`### ${c.seoTitle} (${url(c.href)})`);
    L.push(`${c.sector}, ${c.company}${c.period ? `, ${c.period}` : ""}. ${c.role}. ${c.summary}`);
    if (c.markdown) L.push(`- Full case study as Markdown: ${url(c.markdown)}`);
    L.push("");
  }
  L.push(`All case studies: ${url("/case-studies")}`);
  L.push("");

  L.push("## Contact");
  L.push(`- Pronouns: ${cvData.pronouns}`);
  L.push(`- Email: ${cvData.contact.email}`);
  L.push(`- Phone: ${cvData.contact.phone}`);
  L.push(`- LinkedIn: https://${cvData.contact.linkedin}`);
  L.push(`- X: ${X_URL}`);
  L.push(`- Site: ${SITE}`);
  L.push("");
  return L.join("\n");
}

/** schema.org Person for the layout's JSON-LD, built from the same career data. */
export function buildPersonJsonLd() {
  const current = cvData.experience[0];
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE}/#person`,
    name: cvData.name,
    alternateName: "Rahul Yamparala",
    url: SITE,
    mainEntityOfPage: `${SITE}/`,
    image: `${SITE}/headshot.png`,
    jobTitle: cvData.title.fintech,
    description: cvData.summary.fintech,
    email: `mailto:${cvData.contact.email}`,
    telephone: cvData.contact.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bangalore",
      addressCountry: "IN",
    },
    worksFor: { "@type": "Organization", name: current.company },
    alumniOf: cvData.education.map((e) => ({
      "@type": "CollegeOrUniversity",
      name: e.institution,
    })),
    knowsAbout: cvData.skills.flatMap((s) => s.items),
    // schema.org Person has no pronoun field. `additionalProperty` is the
    // documented place for one, and it keeps the value machine-readable for the
    // parsers that read JSON-LD rather than the PDF.
    additionalProperty: {
      "@type": "PropertyValue",
      name: "Pronouns",
      value: cvData.pronouns,
    },
    sameAs: [
      `https://${cvData.contact.linkedin}`,
      X_URL,
      "https://superteam.fun/earn/t/yamparalarahul",
      "https://medium.com/@yamparala",
      "https://www.youtube.com/@yamparalarahul",
    ],
  };
}
