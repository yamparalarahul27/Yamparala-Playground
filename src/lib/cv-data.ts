/**
 * The resume record. Single source of truth for every surface that states Rahul's
 * career: the `/cv` preview, the four PDFs in `public/resume/`, `/llms.txt`, and the
 * Person JSON-LD.
 *
 * It used to be only half of that. `scripts/generate-cv-pdfs.mjs` carried its own
 * hardcoded copy, so the resume a recruiter read on `/cv` was a different document
 * from the one they downloaded: different titles, different summaries, no location in
 * the header, and no projects. The generator now imports this file, so the drift
 * cannot come back.
 *
 * Copy rules, inherited from the PDFs and applied to every surface: no em-dashes,
 * "and" rather than "&", plain words, a real number wherever one exists. Content is
 * NDA safe. The crypto trading work is described by scope and role, never by product specifics.
 */

export type Industry = "ai" | "b2b" | "fintech";

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  /** One line of framing above the bullets. Carries the NDA boundary for Equicomtech. */
  context?: string;
  /** Full list. The detailed CV renders these. */
  bullets: string[];
  /** Trimmed list. The one-page PDF and the `/cv` preview render these, so what a
   *  recruiter reads on the page is what lands in the downloaded file. */
  shortBullets: string[];
}

export interface Skill {
  category: string;
  /** Kept as an array, not a sentence: `knowsAbout` in the JSON-LD needs discrete
   *  terms, and the PDF joins them back with ", " for its single-line layout. */
  items: string[];
}

export interface Education {
  institution: string;
  degree: string;
  /** Set when the qualification was not completed. Every renderer shows this instead
   *  of a bare year, which otherwise reads as a finished degree.
   *
   *  It also marks the entry as droppable: `shownEducation` takes out the entries
   *  carrying a note when the dropout is not being mentioned, rather than printing
   *  them without it. See that function for why the note cannot simply be hidden. */
  note?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  /** Issuer's credential badge, when one exists. Optional on purpose: the PDF
   *  renderer and /llms.txt stay text-only, so a certification without artwork
   *  still reads correctly everywhere. Just the path: the render size belongs to
   *  the surface drawing it, and passing intrinsic dimensions to next/image made
   *  it fetch a 1080px file for a 32px badge. */
  badge?: string;
}

export interface Community {
  name: string;
  role: string;
  /** Public proof link, rendered after the role where the surface has room. */
  href?: string;
}

export interface CVData {
  name: string;
  /**
   * Stated explicitly because ATS and job-portal parsers only pick pronouns up when
   * they are a labelled field in the header block. Left implicit, they are dropped
   * from the parsed profile entirely.
   */
  pronouns: string;
  location: string;
  title: Record<Industry, string>;
  contact: {
    email: string;
    phone: string;
    website: string;
    websiteUrl: string;
    linkedin: string;
    linkedinUrl: string;
    github: string;
    githubUrl: string;
    superteam: string;
    superteamUrl: string;
  };
  summary: Record<Industry, string>;
  /** Reverse-chronological, and it stays that way on every surface. See `getOrderedCV`. */
  experience: Experience[];
  /** The one-page Projects section. Four lines, each with the proof link inline. */
  projects: string[];
  /**
   * The cover letter, three paragraphs per sector. Opens on how Rahul works rather
   * than on the job title, because the method is the part few designers can claim.
   * The salutation, the subject line, and the sign-off are not stored: the letter
   * component builds them from the company and role the reader types in.
   */
  coverLetter: Record<Industry, string[]>;
  skills: Skill[];
  /** Most relevant category first, per sector. Same content, reordered. */
  skillOrder: Record<Industry, string[]>;
  education: Education[];
  certifications: Certification[];
  community: Community[];
}

/**
 * On the AgentUX release count: 137 is the figure as of 2026-07-30, and the only
 * place recording where it came from is the comment above `agentUxProof` in
 * `agentux-case-study.ts`, which tracks it against the product's own changelog.
 * It read 112 here for long enough to reach everything downstream of this file:
 * the four generated PDFs, `/cv`, `/llms-full.txt`, and the 404 snapshot tile,
 * while that comment had already moved through 123 to 137 and warned in writing
 * about exactly this. Check there before quoting it, and re-run `pnpm
 * generate-cv` after changing it or the PDFs keep the old number.
 */
export const cvData: CVData = {
  name: "Yamparala Rahul",
  pronouns: "He/Him/His",
  location: "Bangalore, India",
  title: {
    fintech: "Design Lead, Fintech and Web3",
    ai: "Design Lead, AI and Platform",
    b2b: "Design Lead, B2B SaaS and Enterprise",
  },
  contact: {
    email: "rahulvignanwork@gmail.com",
    phone: "+918897132717",
    website: "hirahul.xyz",
    websiteUrl: "https://www.hirahul.xyz",
    linkedin: "linkedin.com/in/yamparalarahul",
    linkedinUrl: "https://www.linkedin.com/in/yamparalarahul/",
    github: "github.com/yamparalarahul27",
    githubUrl: "https://github.com/yamparalarahul27",
    superteam: "superteam.fun/earn/t/yamparalarahul",
    superteamUrl: "https://superteam.fun/earn/t/yamparalarahul",
  },
  summary: {
    fintech:
      "Design lead and design engineer with 6 years across Web3 (Crypto), B2B SaaS, and healthcare. " +
      "I built Equicomtech's design function from zero to four as its third employee. " +
      "I ship the prototypes in code. 11 Superteam bounty wins.",
    ai:
      "Design lead and design engineer with 6 years across Web3 (Crypto), B2B SaaS, and healthcare. " +
      "I built Equicomtech's design function from zero to four and the tooling it works in: AgentUX " +
      "serves shipped screens to people and AI agents over REST and MCP. " +
      "I prototype in code with Claude and Cursor.",
    b2b:
      "Design lead and design engineer with 6 years across B2B SaaS, Web3 (Crypto), and healthcare. " +
      "I built Equicomtech's design function from zero to four and own the design system. At Entytle I " +
      "was the only designer for two years, across four solutions on desktop and mobile, and raised " +
      "retention by 7 percent. I prototype in code, so dense workflows get tested before they ship.",
  },
  experience: [
    {
      company: "Equicomtech",
      role: "Design Lead",
      period: "Jul 2025 - Present",
      location: "Bangalore, India",
      context:
        "Crypto trading platform. Built the design function here from zero to four. " +
        "Product specifics are under NDA, so scope and process are shown here.",
      bullets: [
        "Built the design function from zero to four: hired all 3 designers from roughly 1,800 applications, grew each into self-directed work, and hold the bar in writing with continuous feedback in Linear.",
        "Shipped the crypto trading MVP: Spot and Futures terminal with order book, charts, leverage, and PnL.",
        "Built and run the design system: tokens, component library, and mobile plus web parity.",
        // 137 was read off the product's own changelog on 2026-07-30 and only
        // goes up: it was 112, then 123, then 137 inside about two weeks. Treat
        // it as a floor and re-read the changelog before sending this anywhere.
        "Built AgentUX, the context layer the team designs against: shipped screens and specs served into Claude and Codex in the codebase. 137 releases since March 2026 across 5 capture paths, used daily by all 3 designers.",
        "Gave AgentUX a single search core for people and AI agents, exposed over REST and MCP with revocable access.",
        "Led the internal Graphics App for design to dev handoff. I scoped it and set up the backend with Supabase, my graphic designer built and shipped the UI, and it replaced shared Drive folders.",
        "Built Trade Lab and a Spot plus Futures order simulator to pressure test flows in code before they reach production.",
      ],
      shortBullets: [
        "Built the design function from zero to four: hired all 3 designers from roughly 1,800 applications, and grew each into self-directed work.",
        "Shipped the crypto trading MVP: Spot and Futures terminal with order book, charts, leverage, and PnL.",
        "Built AgentUX, the context layer the team designs against: shipped screens and specs served into Claude and Codex in the codebase, with a search API for people and AI agents over REST and MCP.",
        "Led the internal Graphics App for dev handoff. I scoped it and set up the backend with Supabase, the team shipped the UI.",
        "Prototype in code. Trade Lab and an order simulator test flows before they reach production.",
      ],
    },
    {
      company: "Pubkey",
      role: "UX Design Engineer, Contract",
      period: "2024",
      location: "Remote",
      context: "Solana ecosystem tooling, open source.",
      bullets: [
        "Rebuilt the open source Discord verification UI on Solana in a 1 month sprint.",
        "The revamp covered Users, NFTs, Communities, and Solana identities and roles inside the Discord server.",
        "Delivered mobile and web designs for the full verification flow, end to end.",
      ],
      shortBullets: [
        "Rebuilt the open source Discord verification UI on Solana in a 1 month sprint. Covered Users, NFTs, Communities, and Solana roles.",
      ],
    },
    {
      company: "Entytle",
      role: "UX Designer",
      period: "2022 - 2024",
      location: "Remote, US based",
      context: "B2B SaaS for installed base management. Think Salesforce for industrial equipment.",
      bullets: [
        "Sole designer for two years: four solutions and the dashboard across them, desktop and mobile. Retention up 7 percent.",
        "Health Check put inspections in technicians' hands: checklists scheduled against an equipment serial, filled in on a phone in the field.",
        "Rebuilt password creation after 7 users hit forgot password in 6 months: audited 20 B2B forms, designed around live validation.",
      ],
      shortBullets: [
        "Sole designer for two years across four solutions, desktop and mobile. Retention up 7 percent.",
        "Health Check: inspections scheduled against an equipment serial, filled in on a phone in the field.",
      ],
    },
    {
      company: "Detrix, then Synclo",
      role: "UI/UX Designer",
      period: "2020 - 2022",
      location: "Hyderabad, India",
      context: "Detrix Networks, pivot to Synclo and merged.",
      bullets: [
        "Phase 1: chain agnostic layer tech. Built a cross chain wallet and an NFT platform.",
        "Phase 2: pivot to healthcare as Synclo. Built QMS for predictive diagnosis, and streamlined check in.",
        "Covered patient facing and doctor facing clinical workflows end to end.",
      ],
      shortBullets: [
        "Phase 1: chain agnostic layer tech. Built a cross chain wallet and an NFT platform.",
        "Phase 2: pivot to healthcare as Synclo. Built QMS for predictive diagnosis, and streamlined check in.",
      ],
    },
    {
      company: "Independent",
      role: "Experiments & Exposure",
      period: "2019 - Present",
      location: "Remote",
      context: "Social media and digital experiments. Content, tools, workflows, and open source.",
      bullets: [
        "11 Superteam Earn wins, 2,630 USD total, across design, research, feedback, and writing.",
        "Deriverse: trading analytics dashboard for a Solana DEX. 2nd place, 200 USDC.",
        "OME-sim: order matching engine written in Rust covering limit, market, stop, TP/SL, and liquidation.",
        "Tegaki: merged pull requests to the open source handwriting annotation library, github.com/gkurt/tegaki.",
      ],
      shortBullets: [
        "11 Superteam Earn wins, 2,630 USD total. Deriverse placed 2nd, 200 USDC.",
        "OME-sim: order matching engine in Rust covering limit, market, stop, TP/SL, and liquidation.",
      ],
    },
  ],
  projects: [
    "AgentUX: the context layer my team designs against. Shipped product screens and specs served into Claude and Codex in the codebase, searchable by people and AI agents.",
    "Deriverse: trading analytics dashboard for a Solana DEX. 2nd place in a Superteam bounty, 200 USDC.",
    "OME-sim: order matching engine in Rust covering limit, market, stop, TP/SL, and liquidation.",
    "DeFi Triangle: crypto design system lab covering foundations, components, and motion.",
  ],
  coverLetter: {
    fintech: [
      "I design in code. Research and referencing run through AgentUX, an MCP server I built, so I start from real product screens instead of memory. I prototype in HTML and React with Claude and Codex in the loop, keep the history on GitHub as branches, and track the work on Linear. Figma comes out when an asset needs adjusting, not before. It is how I learned exchange mechanics too. I wrote an order matching engine in Rust covering limit, market, stop, TP/SL, and liquidation, so order types, leverage, and liquidation are things I have implemented, not just drawn.",
      "I joined Equicomtech as its third employee and built the design function from zero to four, hiring all three designers myself. We shipped the crypto trading MVP: Spot and Futures terminal with order book, charts, leverage, and PnL. What I am most pleased with is not the shipping, it is that all three now run self-directed work \u2014 a tool that replaced our Drive handoff, the reference capture our specs cite, and liquidation flows proposed without being asked for. I also built AgentUX, the context layer the team designs against, and Trade Lab, where I pressure test terminal flows before they reach production.",
      "My range is the part a resume flattens: Web3 (Crypto), B2B SaaS, and healthcare, and design that ends in shipped code rather than a handoff. What I am looking for is narrower. A stable mid-stage company, and an engagement long enough that the team, the design system, and the product compound instead of resetting.",
    ],
    ai: [
      "I design in code. Research and referencing run through AgentUX, an MCP server I built, so I start from real product screens instead of memory. I prototype in HTML and React with Claude and Codex in the loop, keep the history on GitHub as branches, and track the work on Linear. Figma comes out when an asset needs adjusting, not before.",
      "I joined Equicomtech as its third employee and built the design function from zero to four, hiring all three designers and building the tooling they work in. AgentUX serves shipped product screens and specs to both people and AI agents over REST and MCP, so the team designs against the product rather than from memory. Used daily by all 3 designers. I prototype with Claude and Cursor in the loop.",
      "My range is the part a resume flattens: Web3 (Crypto), B2B SaaS, and healthcare, and design that ends in shipped code rather than a handoff. What I am looking for is narrower. A stable mid-stage company, and an engagement long enough that the team, the design system, and the product compound instead of resetting.",
    ],
    b2b: [
      "I design in code. Research and referencing run through AgentUX, an MCP server I built, so I start from real product screens instead of memory. I prototype in HTML and React with Claude and Codex in the loop, keep the history on GitHub as branches, and track the work on Linear. Figma comes out when an asset needs adjusting, not before. Dense enterprise workflows get tested before they ship, not after.",
      "At Entytle I was the only designer for two years, on a B2B SaaS product for installed base management: four solutions on desktop and mobile, and retention up 7 percent. The work I would point at first is Health Check, which put equipment inspections in technicians' hands. At Equicomtech I joined as the third employee, built the design function from zero to four, and own the design system, tokens through to mobile and web parity.",
      "My range is the part a resume flattens: Web3 (Crypto), B2B SaaS, and healthcare, and design that ends in shipped code rather than a handoff. What I am looking for is narrower. A stable mid-stage company, and an engagement long enough that the team, the design system, and the product compound instead of resetting.",
    ],
  },
  skills: [
    {
      category: "Trading and fintech",
      items: [
        "Order book",
        "matching engine",
        "order types (limit, market, stop, TP/SL)",
        "leverage and liquidation",
        "charts and market data",
        "Spot and Futures terminals",
        "fiat on and off ramp",
        "KYC",
        "PnL",
        "portfolio and risk states",
      ],
    },
    {
      category: "Design",
      items: [
        "Design systems",
        "prototyping",
        "user research",
        "competitor research",
        /* Sits with the research items rather than under AI, because the work
           behind it is not a tool: the In Clinic practice dashboard reads an
           activity heatmap and top-ten diagnoses back to a clinic, its analytics
           panel separates what the data says from what it suggests, NMS surfaces
           throughput and wait time, and Deriverse was a trading-analytics build.
           Claimed here because those exist, not as an aspiration.

           "tokens" and "component libraries" came out to pay for it. The
           one-pager has almost no vertical slack and this line costs a wrap, so
           something had to go; both are already implied by "Design systems" one
           item earlier. Adding it without removing them pushed CV-ai and CV-b2b
           to two pages, under a download button that says "One page". */
        "insights from data",
        /* Sits with the research items rather than under AI, because the work
           behind it is not a tool: the In Clinic practice dashboard reads an
           activity heatmap and top-ten diagnoses back to a clinic, its analytics
           panel separates what the data says from what it suggests, NMS surfaces
           throughput and wait time, and Deriverse was a trading-analytics build.
           Claimed here because those exist, not as an aspiration. */
        // Earned rather than claimed: focus rings and lightbox/menu focus
        // (PR #173), the landing tab-order fix, /mello under reduced motion,
        // and the day-theme accent brought to AA. Evidence and the audit that
        // found the last one are in docs/accessibility-audit-2026-08-29.md.
        "accessibility",
        "Figma",
      ],
    },
    {
      category: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML and CSS", "Rust (basics)"],
    },
    {
      category: "Web3",
      items: ["Solana", "DeFi interfaces", "dApp design", "blockchain tooling"],
    },
    {
      category: "AI",
      items: ["Claude", "Cursor", "MCP", "AI assisted research", "prompt engineering"],
    },
    {
      category: "Backend and infra",
      items: ["Supabase", "Cloudflare", "Vercel", "system design (learning)"],
    },
    {
      category: "Leadership",
      // Ordered so the people work comes first. "Hiring, work allocation,
      // design ops" read as a list of duties on a project; what a Design
      // Manager screen is looking for is whether anyone grew under you.
      //
      // Keep the phrases short. This row wraps on the one-page PDFs, and the
      // longer wording tried first ("coaching to self-directed work", "written
      // expectations") pushed the ai and b2b variants onto a second page while
      // fintech still fit — which is why `npm run generate-cv` has a page-count
      // guard. Re-run it after editing this list.
      items: [
        "Building a design function",
        "hiring at volume",
        "coaching reports",
        "design ops",
        "design reviews",
        "PRD ownership",
        "dev handoff",
      ],
    },
  ],
  skillOrder: {
    fintech: ["Trading and fintech", "Design", "Frontend", "Web3", "AI", "Leadership", "Backend and infra"],
    ai: ["AI", "Design", "Frontend", "Leadership", "Trading and fintech", "Web3", "Backend and infra"],
    b2b: ["Design", "Frontend", "Leadership", "Trading and fintech", "AI", "Web3", "Backend and infra"],
  },
  education: [
    // Rahul did not finish the degree. Stated plainly rather than implied by a year.
    { institution: "Vignan University", degree: "B.Tech", note: "Dropped out in 2019" },
  ],
  certifications: [
    {
      name: "Google UX Design Certificate",
      issuer: "Google",
      badge: "/logos/googleuxdesign.webp",
    },
    {
      // "Practitioner" is the level the badge itself carries. IBM issues three
      // (Practitioner, Co-Creator, Team Essentials), so naming it is the more
      // precise claim.
      name: "Enterprise Design Thinking Practitioner",
      issuer: "IBM",
      badge: "/logos/ibm.webp",
    },
  ],
  community: [
    {
      name: "Superteam India",
      role: "Contributor. 11 bounty wins, 2,630 USD",
      href: "superteam.fun/earn/t/yamparalarahul",
    },
    { name: "IslandDAO", role: "Member" },
    { name: "Greed Academy", role: "Graduate" },
  ],
};

export interface OrderedCV {
  name: string;
  pronouns: string;
  location: string;
  title: string;
  contact: CVData["contact"];
  summary: string;
  experience: Experience[];
  projects: string[];
  coverLetter: string[];
  skills: Skill[];
  education: Education[];
  certifications: Certification[];
  community: Community[];
}

/**
 * The sector view of the record: title, summary, and skill order change, nothing else.
 *
 * Experience is deliberately left in reverse-chronological order. An earlier version
 * relevance-sorted it, which put Entytle (2022 to 2024) above Equicomtech (2025 to
 * present) on the B2B resume. A scrambled timeline reads as a red flag to a human and
 * breaks date parsing for an ATS, and no amount of sector fit is worth that.
 */
export function getOrderedCV(data: CVData, industry: Industry): OrderedCV {
  const order = data.skillOrder[industry];
  const skills = order
    .map((category) => data.skills.find((s) => s.category === category))
    .filter((s): s is Skill => Boolean(s));

  return {
    name: data.name,
    pronouns: data.pronouns,
    location: data.location,
    title: data.title[industry],
    contact: data.contact,
    summary: data.summary[industry],
    experience: data.experience,
    projects: data.projects,
    coverLetter: data.coverLetter[industry],
    skills,
    education: data.education,
    certifications: data.certifications,
    community: data.community,
  };
}

/**
 * The education-and-certifications line, and the recognition line beneath it.
 *
 * Both the `/cv` preview and the PDF generator call these rather than formatting the
 * same fields themselves. That is the point: two renderers writing the same sentence
 * by hand is exactly how the page and the download drifted apart in the first place.
 */
/**
 * The schooling to print, given whether the dropout is being mentioned.
 *
 * Not mentioning it removes the whole entry, and that is the point rather than an
 * implementation detail. "B.Tech, Vignan University." with the note taken off is a
 * stronger claim than the truth, not a quieter one: it is the finished degree the
 * note exists to prevent the line from implying, which is what makes silently
 * dropping just the note the one option that is actually dishonest.
 *
 * So the choice on offer is between saying it and not raising the subject. Without
 * the entry the line is certifications only -- Google, IBM, Greed Academy -- and
 * nothing about Vignan appears at all.
 *
 * Keyed on `note` rather than on the institution, so a second unfinished
 * qualification is covered by the same rule instead of needing a name added here.
 */
export function shownEducation(data: CVData, mentionDropout = true): Education[] {
  return mentionDropout ? data.education : data.education.filter((e) => !e.note);
}

export function educationLine(data: CVData, mentionDropout = true): string {
  const schooling = shownEducation(data, mentionDropout)
    .map((e) => (e.note ? `${e.degree}, ${e.institution}. ${e.note}.` : `${e.degree}, ${e.institution}.`))
    .join(" ");
  const certs = data.certifications.map((c) => `${c.name}, ${c.issuer}.`).join(" ");
  // Joined on the non-empty parts: with the schooling gone this would otherwise
  // open with a space, which shows up as an indent in the PDF's bullet.
  return [schooling, certs].filter(Boolean).join(" ");
}

/**
 * One line per community entry rather than one joined sentence.
 *
 * Joined, the three ran together and "Greed Academy" landed mid-line wherever the
 * wrap happened to fall. A membership per line reads as a list, which is what it is.
 */
export function recognitionLines(data: CVData): string[] {
  return data.community.map((c) =>
    c.href ? `${c.name}: ${c.role}, ${c.href}.` : `${c.name}: ${c.role}.`
  );
}
