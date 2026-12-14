/**
 * The Ask Rahul answer bank.
 *
 * Every reply the panel can give is written here, in Rahul's voice, first person.
 * No model writes text. TypeSafe's Jev, a System One model, only decides which
 * entry a visitor's question maps to and reports how sure it is; the router in
 * `ask-rahul-router.ts` turns that into answer / closest / none / off topic.
 * Full write-up: docs/patterns/ask-rahul-panel.md.
 *
 * Copy rules match cv-data.ts: no em-dashes, "and" rather than "&", plain words,
 * a real number wherever one exists, NDA safe. Every fact here already appears
 * on a public page (cv-data, rahul-index, blog, apps). Do not add a claim that
 * is not, and never link a gated note from an answer.
 *
 * `question` is what the visitor is effectively asking and doubles as the chip
 * label. `examples` are the paraphrases the router sees, so write them the way
 * people actually type, terse ones included. `notFor` draws the boundary
 * against a confusable neighbour, which is where a thirty plus option Choice
 * goes wrong. Both ship to the model; the `answer` text never does.
 *
 * `next` and `work` never reach the model either; they are what the panel does
 * after an answer lands. `next` is the follow-up chips, so a visitor always has
 * somewhere to go: write it as the question this reader is likely to ask next.
 * `work` is Work Atlas artifact ids rendered as a thumbnail rail under the
 * answer. Pick them by hand rather than by tag: the rail is a claim about what
 * best shows the answer, and `ask-rahul-work.ts` drops anything that is not
 * Public or that points into a gated path, so a stale id fails closed.
 */

export type AskLink = {
  label: string;
  href: string;
};

export type AskAnswer = {
  id: string;
  question: string;
  examples: readonly string[];
  notFor?: string;
  /** One paragraph per string. */
  answer: readonly string[];
  links?: readonly AskLink[];
  /** Label over `links`, for an answer where the default "Links" reads wrong
   *  (profiles to reach out on, a product to try). */
  linksLabel?: string;
  /** Render the email actions under the answer. */
  email?: boolean;
  /** Follow-up chips, bank ids, in the order shown. */
  next?: readonly string[];
  /** Work Atlas artifact ids, shown as a thumbnail rail under the answer. */
  work?: readonly string[];
  /** Short label for a chip where the full question will not fit (the landing
   *  bar). Picking it still shows the full `question` in the thread. */
  chip?: string;
  /** Site paths this entry is about, each with everything under it. When the
   *  visitor asks from one of them, the router tells Jev, so "what is this?"
   *  on /agentux lands on AgentUX. Only the id reaches the model. */
  pages?: readonly string[];
};

/** Model alias the router asks. Pin a version here if an upgrade shifts routing. */
export const ASK_MODEL = "jev-latest";

/** Hard cap on a visitor question, enforced in the composer and again in the route. */
export const ASK_QUESTION_MAX_LENGTH = 280;

export const ASK_EMAIL = "rahulvignanwork@gmail.com";

export const askAnswers: readonly AskAnswer[] = [
  {
    id: "who",
    question: "Who are you and what do you do?",
    examples: [
      "Tell me about yourself",
      "What is your role?",
      "Introduce yourself",
      "What kind of designer are you?",
      "who is rahul",
    ],
    answer: [
      "I am Rahul, a Senior Product Designer for fintech products, from Bangalore. I have been designing for about six years now, across Web3, B2B SaaS and healthcare.",
      "Right now I lead design at Equicomtech, where we are building a financial product, and I like to prototype in code rather than stop at mockups.",
      "If you want the long version, you are already on it. The CV is the short one.",
    ],
    links: [
      { label: "CV", href: "/cv" },
      { label: "Career wiki", href: "/wiki" },
    ],
    next: ["now", "work", "exploring"],
  },
  {
    id: "work",
    question: "Can I see your work?",
    pages: ["/ui"],
    examples: [
      "Show me your portfolio",
      "Where should I start?",
      "What is your best work?",
      "show me screens",
      "What have you worked on?",
      "What things have you worked on?",
    ],
    notFor:
      "Work in one sector, such as fintech, Web3, healthcare or B2B, or on mobile, which have their own entries; and case studies or long reads, which have their own entry.",
    answer: [
      "I would start with the things I built myself. AgentUX is the catalogue my team designs against, Trade Lab is my live experiment in the experiences a financial product can have, and Deriverse is a trading dashboard that placed second in a Superteam bounty.",
      "If you want long reads, there are four case studies, Synclo and Entytle among them. And every screen I can show publicly sits on one canvas, which you can filter by platform.",
    ],
    links: [
      { label: "AgentUX", href: "/agentux" },
      { label: "Trade Lab", href: "/trade-lab" },
      { label: "Case studies", href: "/case-studies" },
      { label: "UI canvas", href: "/ui" },
    ],
    next: ["casestudies", "mobile", "fintech"],
    work: [
      "deriverse-trading-journal",
      "pubkey-discord-verification",
      "entytle-b2b-product-design",
      "synclo-qms-ipad",
      "kridafans-fantasy-product",
    ],
  },
  {
    id: "casestudies",
    question: "Do you have case studies?",
    pages: ["/case-studies"],
    examples: [
      "Do you have case studies?",
      "Is there any case study?",
      "Show me a case study",
      "case studies",
      "Can I read a case study?",
      "Where are your case studies?",
      "Any long read on your work?",
      "Do you have UX case studies?",
    ],
    notFor: "One named study, such as Pubkey, Synclo or Entytle, when the question is about that study itself.",
    answer: [
      "Yes, four. Synclo is a suite of hospital products I designed as the only designer, and why we started with medium-sized hospitals. Entytle is two years as the only designer on B2B SaaS for industrial OEMs, told through one machine's life, and password creation UX is a focused study from that time. Pubkey is a 2024 contract on Discord verification for Solana.",
      "They are all on one page. Synclo also reads as Markdown, if you would rather hand it to an AI.",
    ],
    links: [
      { label: "All case studies", href: "/case-studies" },
      { label: "Synclo", href: "/synclo" },
      { label: "Entytle", href: "/entytle" },
      { label: "Pubkey", href: "/pubkey" },
    ],
    next: ["health", "b2b", "work"],
    work: ["synclo-qms-ipad", "entytle-b2b-product-design", "pubkey-discord-verification"],
  },
  {
    id: "mobile",
    question: "Have you designed mobile apps?",
    pages: ["/ui/mobile"],
    examples: [
      "Mobile design experience?",
      "Show me your app designs",
      "iOS or Android work?",
      "Have you shipped a native app?",
      "mobile",
    ],
    notFor: "The design system and mobile plus web parity, which is the design system entry.",
    answer: [
      "Yes, quite a few. It started at Synclo, where I designed the patient, doctor and check in apps. After that came DaxP for a US healthcare client, a crypto checkout concept for CryptoPool, and a few concepts for fintech and kids' money.",
      "These days I look after the design system across mobile and web at Equicomtech, and on the side I build YamDrive, an iPhone app made in React Native and Expo, now on the App Store.",
    ],
    links: [
      { label: "Mobile UI", href: "/ui/mobile" },
      { label: "YamDrive", href: "/yamdrive" },
    ],
    next: ["exploring", "designsystem", "fintech"],
    work: [
      "synclo-checkin-triage",
      "synclo-patients-app-mobile",
      "cryptopool-mobile-on-off-ramp",
      "daxp-mobile-healthcare",
      "marshmallow-kids-money-mobile-concept",
    ],
  },
  {
    id: "now",
    question: "What are you working on right now?",
    pages: ["/equicom"],
    examples: [
      "What is your current job?",
      "Where do you work?",
      "What are you building these days?",
      "current project",
      "Tell me about Equicomtech",
      "What is the trading product?",
      "How long have you been at Equicomtech?",
    ],
    notFor: "Why the current work is hidden, which is the NDA entry.",
    answer: [
      "I lead design at Equicomtech. I joined in July 2025 as the third employee, built the design team from zero to four, and a year in I look after all of design there, across mobile, web, marketing and the back office.",
      "We have shipped the MVP, a Spot and Futures trading terminal with order book, charts, leverage and PnL. The product itself is under NDA, so publicly I can only show you the scope and how we worked.",
    ],
    links: [
      { label: "Trade Lab", href: "/trade-lab" },
      { label: "NDA access", href: "/nda" },
    ],
    next: ["fintech", "lead", "nda"],
  },
  {
    id: "nda",
    question: "Why can't I see your current work?",
    pages: ["/nda"],
    examples: [
      "What is under NDA?",
      "Can I see the Equicomtech screens?",
      "How do I request access to the locked pages?",
      "Why are some pages password protected?",
      "nda",
    ],
    notFor: "What the current role is, which is the current work entry.",
    answer: [
      "Equicomtech's product is confidential, so I keep the detailed screens behind a gate. If you want a feel for the work, Trade Lab is public and uses the same terminal patterns, pressure tested in code.",
      "And if you are hiring and want to see the gated pages, the NDA page tells you how to ask for access.",
    ],
    links: [
      { label: "Request access", href: "/nda" },
      { label: "Trade Lab", href: "/trade-lab" },
    ],
    next: ["tradelab", "now", "contact"],
  },
  {
    id: "lead",
    question: "Have you led a design team?",
    chip: "Led a design team?",
    examples: [
      "Do you manage designers?",
      "How big is your team?",
      "Are you a people manager?",
      "What is your leadership experience?",
      "How do you hire designers?",
      "Have you built a team from scratch?",
    ],
    answer: [
      "Yes. We are a design team of four: me and three designers. There was no design team when I joined Equicomtech, so I built it from zero and hired all three designers myself, out of roughly 1,800 applications.",
      "What I care about most is helping each of them grow into working on their own. I write down what good looks like, give feedback as we go in Linear, and I own the PRDs and the design reviews.",
      "It is working: one of them now leads marketing and prototyping and manages another designer, while I work on mobile and the back office.",
    ],
    links: [{ label: "CV", href: "/cv" }],
    next: ["process", "ai", "graphics"],
  },
  {
    id: "process",
    question: "How do you work? What is your design process?",
    pages: ["/process"],
    examples: [
      "Walk me through your process",
      "How do you approach a new feature?",
      "What is your methodology?",
      "How do you go from idea to shipped screen?",
      "Are you good at prototyping?",
      "design process",
    ],
    notFor: "Which tools are in the stack, which is the Figma and tools entry.",
    answer: [
      "I usually start from two things: what we can actually ship, and what users already expect. For the second I lean on AgentUX, a catalogue of real product screens I built, so I begin from shipped UI and not from memory.",
      "From there I prototype in HTML and React with Claude and Codex, built against real backend state and what competitors do. Everything lives on GitHub and Linear, and Figma only comes in when an asset needs adjusting.",
    ],
    links: [
      { label: "Process walkthrough", href: "/process" },
      { label: "Working agreement", href: "/md" },
    ],
    next: ["figma", "code", "agentux"],
  },
  {
    id: "figma",
    question: "Do you use Figma? What tools do you use?",
    examples: [
      "Figma or code?",
      "What is your design stack?",
      "Do you still design in Figma?",
      "Which software do you use?",
      "tools",
    ],
    notFor:
      "The overall process and sequence of work, which is the process entry; tools Rahul built himself, which is the tools entry; his laptop and gear, which is the setup entry.",
    answer: [
      "Yes, but only at the last stage. I prototype in code first, in HTML and React with Claude and Codex, and I bring Figma in when an asset needs adjusting or a handoff needs a file.",
      "For the things I ship myself, I use Next.js, TypeScript, Tailwind, Supabase and Cloudflare.",
    ],
    links: [{ label: "Working agreement", href: "/md" }],
    next: ["process", "code", "designsystem"],
  },
  {
    id: "code",
    question: "Can you code?",
    examples: [
      "Do you write production code?",
      "Are you a design engineer?",
      "What languages do you know?",
      "Do you know React?",
      "Do you know React Native or Expo?",
      "Do you code with AI?",
      "Can you code without AI?",
      "frontend skills",
    ],
    notFor:
      "How this site or this panel is built, which is its own entry; what Rahul is exploring right now, which is the exploring entry; or the spoken languages he speaks, which is the languages entry.",
    answer: [
      "Honestly, I build with AI, not from memory. I do not write code on my own; Claude and Codex write it, and I look things up when I need to understand them. What I bring is the logic, the flows and the basic system design, and I review and ship what comes out.",
      "That is how I built Trade Lab, AgentUX and this site, and it is how I am learning React Native with Expo now. I also designed OME-sim, an order matching engine in Rust that handles limit, market, stop, TP/SL and liquidation.",
    ],
    links: [
      { label: "OME-sim", href: "https://ome.defitriangle.xyz" },
      { label: "Trade Lab", href: "/trade-lab" },
    ],
    next: ["tradelab", "site", "process"],
  },
  {
    id: "fintech",
    question: "What is your fintech and trading experience?",
    examples: [
      "Have you designed a financial product?",
      "Do you understand order books and leverage?",
      "What trading products have you shipped?",
      "fintech background",
      "Have you worked on payments or KYC?",
      "What is OME-sim?",
      "Show me your fintech work",
    ],
    notFor: "Trade Lab on its own, or Deriverse on its own, which have their own entries.",
    answer: [
      "Most of it comes from Equicomtech, where I shipped a Spot and Futures trading terminal with order book, charts, leverage and PnL. Before I designed it, I designed OME-sim, an order matching engine, so I had worked through how order types, leverage and liquidation behave, not just drawn them.",
      "Around that I built Trade Lab, an order simulator, and Deriverse, a trading analytics dashboard that placed second in a Superteam bounty. I have also designed KYC and fiat on and off ramp flows.",
    ],
    links: [
      { label: "Trade Lab", href: "/trade-lab" },
      { label: "Deriverse", href: "/deriverse" },
    ],
    next: ["tradelab", "deriverse", "now"],
    work: [
      "deriverse-trading-journal",
      "ux-sprint-investment-dashboard",
      "cryptopool-mobile-on-off-ramp",
      "personal-finance-app-mobile-concept",
    ],
  },
  {
    id: "web3",
    question: "What is your Web3 and crypto background?",
    examples: [
      "Have you worked on Solana?",
      "Any blockchain experience?",
      "Do you know DeFi?",
      "crypto projects",
      "Are you in any DAOs?",
      "Show me your crypto work",
    ],
    answer: [
      "It goes back to 2020, when I joined Detrix and designed a cross chain wallet and an NFT platform. In 2024 I came back to it with Pubkey, rebuilding their open source Discord verification UI on Solana in a one month sprint.",
      "Along the way I have picked up 11 bounty wins as a Superteam India contributor and joined IslandDAO. And today I lead design for a financial product.",
    ],
    links: [
      { label: "Pubkey", href: "/pubkey" },
      { label: "Superteam profile", href: "https://superteam.fun/earn/t/yamparalarahul" },
    ],
    next: ["superteam", "pubkey", "fintech"],
    work: [
      "proteus-detrix-defi-mobile",
      "kridafans-fantasy-product",
      "pubkey-discord-verification",
      "dmusic-detrix-web3-music",
    ],
  },
  {
    id: "b2b",
    question: "What is your B2B SaaS experience?",
    pages: ["/entytle", "/entytle/screens"],
    examples: [
      "Enterprise software experience?",
      "Tell me about Entytle",
      "Have you designed dashboards for business users?",
      "SaaS background",
    ],
    notFor: "Consumer products, which is the B2C entry.",
    answer: [
      "I spent two years at Entytle, B2B SaaS that helps industrial OEMs know where every machine they sold is, when it needs service and what that service is worth. I was the sole designer across four products and a dashboard.",
      "If you only look at one piece, make it Quote Agent: the model drafts a quote from a customer's email, and a person checks it and sends it. The case study follows one chiller through its life in a plant model, and every other screen is on its own page.",
    ],
    links: [
      { label: "Entytle", href: "/entytle" },
      { label: "Every Entytle screen", href: "/entytle/screens" },
      { label: "Password UX", href: "/password-ux" },
    ],
    next: ["b2c", "health", "process"],
    work: ["entytle-b2b-product-design"],
  },
  {
    id: "b2c",
    question: "Have you designed consumer products?",
    examples: [
      "Do you have B2C work?",
      "Consumer apps you designed",
      "Show me your B2C projects",
      "Have you designed for end users rather than businesses?",
      "b2c",
    ],
    notFor: "Business software for teams, which is the B2B SaaS entry, or mobile on its own.",
    answer: [
      "Yes, a fair bit. There is the financial product I design at Equicomtech, KridaFans' football fantasy on web3, Synclo's patient apps, and Dev'ison, a reading app for developer papers and news.",
      "The rest are concepts, around kids' money, personal finance, edtech and fitness.",
    ],
    links: [
      { label: "UI canvas", href: "/ui" },
      { label: "Dev'ison", href: "/devison" },
    ],
    next: ["mobile", "fintech", "b2b"],
    work: [
      "kridafans-fantasy-product",
      "devison-ai-reading",
      "synclo-patients-app-mobile",
      "marshmallow-kids-money-mobile-concept",
      "quizverse-edtech-mobile-concept",
    ],
  },
  {
    id: "health",
    question: "Have you worked in healthcare?",
    pages: ["/healthcare", "/synclo"],
    examples: [
      "Healthcare design experience?",
      "Tell me about Synclo",
      "Clinical workflows?",
      "medical software",
      "Show me your healthcare screens",
    ],
    answer: [
      "Yes. In 2022 Detrix pivoted to healthcare and became Synclo, and I moved with it. I designed a queue management system (QMS) for predictive diagnosis and streamlined patient check in, for both patients and doctors.",
      "I also designed DaxP as a freelance project, a mobile app for a US healthcare client with medicine delivery tracking and AR pill identification.",
    ],
    links: [
      { label: "Synclo case study", href: "/synclo" },
      { label: "Healthcare work", href: "/healthcare" },
    ],
    next: ["b2b", "mobile", "work"],
    work: [
      "synclo-qms-ipad",
      "synclo-in-clinic",
      "synclo-checkin-triage",
      "daxp-mobile-healthcare",
    ],
  },
  {
    id: "agentux",
    question: "What is AgentUX?",
    pages: ["/agentux"],
    examples: [
      "Tell me about AgentUX",
      "What is the MCP server you built?",
      "How does your team use AgentUX?",
      "design reference library",
      "agentux",
    ],
    answer: [
      "I built AgentUX to keep my team’s design references, decisions and tasks together. Screens, videos, links, docs and prototypes become evidence we can attach to work, with an owner and discussion. People and AI agents search the same reviewed reference library through REST and MCP.",
      "All three of my designers use it every day. Capture includes a Safari extension and an iOS app on TestFlight. It is public, so you can try it in guest mode, including up to two tasks that stay in your browser.",
    ],
    links: [
      { label: "AgentUX", href: "/agentux" },
      { label: "AI access", href: "/agentux/ai" },
    ],
    next: ["ai", "process", "lead"],
  },
  {
    id: "tradelab",
    question: "What is Trade Lab?",
    pages: ["/trade-lab"],
    examples: [
      "Tell me about Trade Lab",
      "Is there a public demo I can try?",
      "Where can I try the terminal?",
      "order simulator",
    ],
    answer: [
      "Trade Lab is my live experiment in the experiences a financial product can have. Before something like an order ticket, the search palette or a login flow reaches production, I pressure test it there in code.",
      "Next to it sits a Spot and Futures order simulator. That is how I check that an order type actually behaves the way the design says it does.",
    ],
    links: [{ label: "Trade Lab", href: "/trade-lab" }],
    next: ["fintech", "code", "nda"],
  },
  {
    id: "deriverse",
    question: "What is Deriverse?",
    pages: ["/deriverse"],
    examples: [
      "Tell me about the Solana DEX dashboard",
      "Which bounty did you win with Deriverse?",
      "trading analytics project",
      "deriverse",
    ],
    answer: [
      "Deriverse is a trading analytics dashboard I built for a Solana DEX. It placed second in a Superteam bounty and won 200 USDC, and it is still live, so you can try it.",
    ],
    links: [
      { label: "Deriverse", href: "/deriverse" },
      { label: "Live app", href: "https://deriverse.defitriangle.xyz" },
    ],
    next: ["superteam", "fintech", "work"],
    work: ["deriverse-trading-journal"],
  },
  {
    id: "superteam",
    question: "What have you won on Superteam?",
    pages: ["/superteam"],
    examples: [
      "Bounty wins?",
      "Superteam Earn record",
      "Have you won hackathons or bounties?",
      "awards",
    ],
    answer: [
      "I have won 11 times on Superteam Earn so far, 2,630 USD in total, across design, research, feedback and writing. Deriverse was one of them, in second place. The full record is on my Superteam profile.",
    ],
    links: [{ label: "Superteam profile", href: "https://superteam.fun/earn/t/yamparalarahul" }],
    next: ["deriverse", "web3", "videos"],
  },
  {
    id: "open",
    question: "Are you open to new roles?",
    chip: "Open to roles?",
    examples: [
      "Are you looking for a job?",
      "What role are you looking for?",
      "Would you consider a new position?",
      "Are you available for hire?",
      "What kind of company do you want to join?",
      "Are you open to contract or part time work?",
      "Do you take freelance projects?",
      "hiring you",
    ],
    notFor:
      "Location and remote work, compensation and notice period, longer term career goals, why Rahul wants a change, or his freelance terms and rates, which have their own entries.",
    answer: [
      "Yes, if it is the right step up. I am over a year into leading design at Equicomtech, so I can lead a team, and I am just as happy hands-on as a senior designer. It depends on what the role needs.",
      "I am open to product roles too, since product is the closest step from design.",
      "If you need help sooner, I can start freelance, contract or part time work right away.",
    ],
    links: [{ label: "CV", href: "/cv" }],
    next: ["compensation", "goals", "remote"],
  },
  {
    id: "goals",
    question: "What are your career goals?",
    examples: [
      "Where do you see yourself in five years?",
      "What is your long term goal?",
      "What do you want to do next in your career?",
      "What are you aiming for?",
      "career plans",
    ],
    notFor: "Whether Rahul is open to a new role now, which is the open to roles entry.",
    answer: [
      "In the next two or three years, I want to grow into a bigger design leadership role.",
      "I am already building toward it at Equicomtech, where I hired my three designers and look after design end to end. I am also learning the product side, owning the number as well as the screen, because it is the closest role to design and it makes me a better lead.",
    ],
    links: [{ label: "CV", href: "/cv" }],
    next: ["lead", "now", "exploring"],
  },
  {
    id: "remote",
    question: "Where are you based? Do you work remotely?",
    examples: [
      "What is your location?",
      "Are you open to remote?",
      "Which city are you in?",
      "Would you relocate?",
      "Are you willing to move to another city for a job?",
    ],
    notFor:
      "Whether Rahul is open to roles at all, which is the open to roles entry; his time zone and hours for calls, which is the hours entry.",
    answer: [
      "I am in Bangalore, India. I am happy working with remote friendly teams, and open to relocating too, as long as there is relocation support and leave to travel home when I need it.",
      "Today I work on site at Equicomtech, but I have worked remotely before, for Entytle in the US and for Pubkey.",
    ],
    next: ["open", "compensation", "contact"],
  },
  {
    id: "compensation",
    question: "What are your salary expectations and notice period?",
    examples: [
      "What is your expected CTC?",
      "When can you start?",
      "notice period",
      "How soon can you join?",
    ],
    notFor:
      "Whether Rahul is open to roles or contract work at all, which is the open to roles entry; freelance terms and rates, which is the freelance entry.",
    answer: [
      "For a full time role, my base is 24 LPA. For a remote role with a team outside India, my base is 1,500 USD a month.",
      "My notice period at Equicomtech is 45 days, and it is negotiable. For freelance, contract or part time work, I can start right away.",
    ],
    email: true,
    next: ["contact", "open", "cv"],
  },
  {
    id: "contact",
    question: "How do I contact you?",
    examples: [
      "What is your email?",
      "How can I reach you?",
      "Are you on LinkedIn?",
      "Can we set up a call?",
      "contact",
    ],
    answer: [
      `My email is ${ASK_EMAIL}, and that is the fastest way to reach me. I am also on X as @yamparalarahul1 and on LinkedIn, and I reply on both.`,
    ],
    email: true,
    linksLabel: "Find me on",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/yamparalarahul/" },
      { label: "X", href: "https://x.com/yamparalarahul1" },
    ],
    next: ["cv", "open", "remote"],
  },
  {
    id: "cv",
    question: "Can I get your resume?",
    pages: ["/cv"],
    examples: [
      "Download your CV",
      "Do you have a PDF resume?",
      "Where is your resume?",
      "one page cv",
    ],
    answer: [
      "Sure. The CV page has a one page version for each sector, fintech, AI or B2B, and each one downloads as a PDF.",
    ],
    links: [{ label: "CV", href: "/cv" }],
    next: ["years", "open", "contact"],
  },
  {
    id: "videos",
    question: "Do you have videos or talks?",
    pages: ["/videos"],
    examples: [
      "Any recorded walkthroughs?",
      "YouTube channel?",
      "product teardowns",
      "Can I watch you work?",
    ],
    answer: [
      "Yes. The videos page has my build walkthroughs, product breakdowns and lessons, and the AgentUX clips are there too.",
    ],
    links: [{ label: "Videos", href: "/videos" }],
    next: ["agentux", "work", "process"],
  },
  {
    id: "education",
    question: "What is your education?",
    examples: [
      "Do you have a degree?",
      "Certifications?",
      "Where did you study?",
      "Are you Google UX certified?",
    ],
    answer: [
      "I started a B.Tech at Vignan University and dropped out in 2019. Since then I have done the Google UX Design Certificate, IBM's Enterprise Design Thinking Practitioner badge, and Greed Academy.",
      "Honestly, the work since 2019 says more than any of those, which is why the wiki exists.",
    ],
    links: [{ label: "Career wiki", href: "/wiki" }],
    next: ["years", "cv", "work"],
  },
  {
    id: "sectors",
    question: "What sectors have you worked in?",
    examples: [
      "Which industries do you know?",
      "What domains have you designed for?",
      "Have you worked outside fintech?",
      "What sectors you worked in?",
      "industries",
    ],
    notFor:
      "One sector in depth (fintech, Web3, B2B SaaS, healthcare, consumer), which have their own entries, the year by year timeline, which is the years of experience entry, or a general 'what have you worked on', which is the work entry.",
    answer: [
      "Four so far. Right now it is crypto and fintech: the trading terminal at Equicomtech, Pubkey's verification app on Solana, and Deriverse.",
      "Before that I spent two years in B2B SaaS at Entytle, on software for industrial manufacturers, and before that healthcare at Synclo, on queue management, patient check in and the clinic workspace.",
      "And it all started with Web3 in 2020 at Detrix, where I designed a cross chain wallet and an NFT platform.",
    ],
    links: [{ label: "Career wiki", href: "/wiki" }],
    next: ["fintech", "b2b", "health"],
    work: [
      "deriverse-trading-journal",
      "entytle-b2b-product-design",
      "synclo-qms-ipad",
      "pubkey-discord-verification",
    ],
  },
  {
    id: "years",
    question: "How many years of experience do you have?",
    examples: [
      "How long have you been designing?",
      "Career timeline?",
      "When did you start?",
      "experience",
    ],
    answer: [
      "About six years now. It started with Yamparala.in in 2019, then Detrix and Synclo from 2020 to 2022, Entytle from 2022 to 2024, a Pubkey contract in 2024, and Equicomtech since July 2025.",
    ],
    links: [
      { label: "Career wiki", href: "/wiki" },
      { label: "CV", href: "/cv" },
    ],
    next: ["open", "cv", "work"],
  },
  {
    id: "site",
    question: "How is this site built?",
    pages: ["/changelog"],
    examples: [
      "tech stack of this portfolio",
      "What is this site made with?",
      "Where is this hosted?",
      "Did you code this yourself?",
    ],
    notFor: "How this chat panel picks its answers, which is the Jev entry.",
    answer: [
      "I build it myself, with AI writing the code. It runs on Next.js 16, React 19 and Tailwind v4, on Cloudflare Workers.",
      "And this panel is not a chatbot. I wrote every answer in it. When you type, TypeSafe's Jev, a System One model, picks the answer that fits and judges how well it fits. If nothing fits well enough, it says so and points you to my email instead of making something up.",
    ],
    links: [{ label: "Changelog", href: "/changelog" }],
    next: ["code", "ai", "agentux"],
  },
  {
    /* The one entry whose answer depends on where it is asked. `/api/ask`
       replaces `answer` with the line for the visitor's page from
       `ask-page-context.ts`, which stays on the server. The router offers it
       to Jev only on a page with a line and no entry of its own, so the text
       here is a fallback that should not show. Never a chip, since a chip
       resolves on the client, which does not have those lines. */
    id: "page",
    question: "What is this page?",
    examples: [
      "What page am I on?",
      "what is this page for",
      "what is this page about",
      "what is this note about",
      "where am I",
      "what am I looking at",
    ],
    notFor:
      "A question about a named project, about who built something or how, or about how the whole site is built. Those have their own entries.",
    answer: ["Each page on this site has a line on what it is for. Ask me from the page, and I will tell you."],
    next: ["work", "who", "contact"],
  },
  {
    id: "jev",
    question: "How does Jev pick an answer?",
    examples: [
      "What is Jev?",
      "How does this chat work?",
      "What powers this chat panel?",
      "Is this an AI chatbot?",
      "Which model are you using?",
      "Did an LLM write these answers?",
      "Are you a bot?",
    ],
    notFor: "How the site itself is built, which is the site entry.",
    answer: [
      "Jev is TypeSafe's System One model. It cannot write text, so it never writes a reply here. Every answer you see, I wrote.",
      "When you type, Jev reads your question against the questions I have answered, picks the closest one, and judges how well it fits.",
      "If it fits well, you get my answer. If it is close, you get the nearest thing I have written and a few others to try. If nothing fits, the panel tells you so and gives you my email instead of making something up.",
    ],
    next: ["site", "ai", "contact"],
  },
  {
    id: "exploring",
    question: "What are you exploring right now?",
    examples: [
      "What are you learning these days?",
      "Any side projects at the moment?",
      "What is your current experiment?",
      "Are you learning React Native?",
      "exploring",
    ],
    notFor:
      "The day job at Equicomtech, which is the current work entry; how AI fits into design work in general, which is the AI entry; or YamDrive itself, which has its own entry.",
    answer: [
      "Two things at the moment. The first is how AI can make the way we work faster: how we brief, prototype, review and hand off. Whatever holds up, I write into /md, the working agreement my team and our agents follow.",
      "The second is mobile apps in React Native and Expo. Right now that is YamDrive, an iPhone app for my Royal Enfield Hunter 350, on the App Store since 4 November 2026. Royal Enfield does not track rides, bike health or the numbers I care about, so I am building it myself.",
    ],
    links: [
      { label: "Working agreement", href: "/md" },
      { label: "YamDrive", href: "/yamdrive" },
    ],
    next: ["ai", "mobile", "code"],
  },
  {
    /* Its own entry since 26 November 2026, so the panel on /yamdrive opens
       on it and "what is this?" there gets the app, not only the page line.
       "What is YamDrive?" was an example of the exploring entry until then.
       Every fact is from /yamdrive's own copy. */
    id: "yamdrive",
    question: "What is YamDrive?",
    pages: ["/yamdrive"],
    examples: [
      "Tell me about YamDrive",
      "What is your iPhone app?",
      "Which app do you have on the App Store?",
      "the Royal Enfield app",
      "your motorcycle app",
      "yamdrive",
    ],
    notFor:
      "What Rahul is exploring in general, which is the exploring entry, or mobile design work across products, which is the mobile entry.",
    answer: [
      "YamDrive is my iPhone app for my Royal Enfield Hunter 350: ride tracking, bike health and the metrics Royal Enfield does not give me, so I built it myself. It has been on the App Store since 4 November 2026.",
      "I design and build it on my own, with Expo and Codex. Its design system is HTML, not Figma, so it stays in sync with the code, and every screen is checked at bigger text sizes.",
    ],
    links: [
      { label: "YamDrive", href: "/yamdrive" },
      { label: "App Store", href: "https://apps.apple.com/app/yamdrive/id6822319720" },
    ],
    next: ["mobile", "code", "exploring"],
  },
  {
    id: "ai",
    question: "How do you use AI in your work?",
    examples: [
      "Do you use ChatGPT or Claude?",
      "AI in your design process?",
      "Are you worried AI replaces designers?",
      "How does your team use AI?",
    ],
    notFor:
      "What Rahul is exploring or building on the side right now, which is the exploring entry; whether he can code, which is the code entry; or AI features inside products, which is the AI in products entry.",
    answer: [
      "Every day. Claude and Codex are my main stack, with HTML for prototypes, and AgentUX feeds them real screens over MCP, so they design against real products instead of guessing.",
      "My view is simple: AI ships the UI, designers own the flow. So before I ask my team for more effort, I make sure they have that leverage.",
    ],
    links: [{ label: "AgentUX AI access", href: "/agentux/ai" }],
    next: ["exploring", "agentux", "process"],
  },
  {
    id: "defitriangle",
    question: "What is DeFi Triangle?",
    examples: [
      "Tell me about DeFi Triangle",
      "What is CIDS?",
      "Your crypto design system side project?",
      "defi triangle",
    ],
    notFor: "Design system work in general, including Equicomtech's, which is the design system entry.",
    answer: [
      "DeFi Triangle started as a place for me to build Web3 interfaces. Later I pivoted it into a design system for Web3, which is CIDS.",
      "It is still an ongoing personal project, and I work on it when I get time. Right now my main focus is YamDrive.",
    ],
    links: [
      { label: "CIDS", href: "/cids" },
      { label: "YamDrive", href: "/yamdrive" },
    ],
    next: ["exploring", "designsystem", "web3"],
    work: ["defi-triangle"],
  },
  {
    id: "designsystem",
    question: "Do you have design system experience?",
    pages: ["/cids"],
    examples: [
      "Have you built a component library?",
      "Tokens and theming?",
      "design system work",
      "mobile and web parity",
    ],
    notFor: "DeFi Triangle or CIDS by name, which is the DeFi Triangle entry.",
    answer: [
      "Yes. At Equicomtech I built the design system and still run it, from the tokens and the component library to keeping mobile and web in step.",
      "On the side there is CIDS, a design system for Web3 that grew out of DeFi Triangle, and Proteus, my own set of reusable components.",
    ],
    links: [
      { label: "CIDS", href: "/cids" },
      { label: "Proteus", href: "https://proteus.defitriangle.xyz" },
    ],
    next: ["figma", "mobile", "work"],
    work: ["defi-triangle", "kridafans-components"],
  },
  {
    id: "pubkey",
    question: "What did you do at Pubkey?",
    pages: ["/pubkey"],
    examples: [
      "Tell me about the Discord verification project",
      "Solana contract work?",
      "pubkey case study",
    ],
    answer: [
      "Pubkey was a one month contract in 2024. I rebuilt their open source Discord verification UI on Solana, covering users, NFTs, communities and Solana roles, end to end on web and mobile.",
      "The full story is one of the case studies on this site.",
    ],
    links: [{ label: "Pubkey case study", href: "/pubkey" }],
    next: ["web3", "work", "remote"],
    work: ["pubkey-discord-verification"],
  },
  {
    id: "graphics",
    question: "What is the Trading Graphics App?",
    pages: ["/equicom/graphics-app"],
    examples: [
      "Internal tools you built?",
      "How does your team hand off assets to developers?",
      "graphics app",
    ],
    notFor: "The financial product itself, which is the current work entry.",
    answer: [
      "It is an internal tool we use to hand graphics from design to dev. I scoped it and set up the Supabase backend, and my graphic designer built and shipped the UI.",
      "It replaced our shared Drive folders, and it sits behind a team login.",
    ],
    next: ["lead", "designsystem", "process"],
  },
  {
    id: "strengths",
    question: "Why should we hire you?",
    examples: [
      "What makes you different?",
      "What is your biggest strength?",
      "Pitch yourself",
      "What do you bring to a team?",
    ],
    answer: [
      "Range, and design that ends in shipped code. I have worked across Web3, B2B SaaS and healthcare, built a design team from zero, and I prototype against the real backend before anyone commits to a design.",
      "The CV has the rest, and the working agreement page shows how I work with AI agents day to day.",
    ],
    links: [
      { label: "CV", href: "/cv" },
      { label: "Working agreement", href: "/md" },
    ],
    next: ["work", "lead", "open"],
  },
  /* Four entries from Rahul's own answers, 26 November 2026. The facts are
     his, given for the panel: about 10 to 12 usability tests ("seen", so
     "been part of", which holds whether he ran or watched them), the
     accessibility that shipped in YamDrive, what he is getting better at,
     and life outside work. */
  {
    id: "research",
    question: "Do you do user research or usability testing?",
    chip: "User research?",
    examples: [
      "Have you run usability tests?",
      "Do you talk to users?",
      "How do you validate a design?",
      "user interviews",
      "Have you done UX research?",
      "How do you test your designs?",
    ],
    notFor: "Rahul's design process in general, which is the process entry.",
    answer: [
      "Some, and I would rather be honest about the size of it: I have been part of about 10 to 12 usability tests.",
      "Most of my checking starts earlier. I begin from what users already expect, using shipped products in AgentUX, and I prototype in code against real backend state.",
    ],
    links: [{ label: "How I work", href: "/process" }],
    next: ["process", "accessibility", "agentux"],
  },
  {
    id: "accessibility",
    question: "Do you design for accessibility?",
    chip: "Accessibility?",
    examples: [
      "Do you follow WCAG?",
      "a11y",
      "Do you check contrast?",
      "Is your app accessible?",
      "Do you design for screen readers?",
      "large text support",
    ],
    notFor: "Design systems in general, which is the design system entry.",
    answer: [
      "Yes, and in YamDrive it shipped. Every colour is a token with a contrast rule, in light and in dark, every screen is checked at bigger text sizes, and buttons and other controls have labels and states for screen readers.",
      "App Store review checked large text and contrast too, and that is the version on the App Store.",
    ],
    links: [{ label: "YamDrive", href: "/yamdrive" }],
    next: ["yamdrive", "designsystem", "mobile"],
  },
  {
    id: "growth",
    question: "What are you working on getting better at?",
    chip: "Getting better at?",
    examples: [
      "What is your biggest weakness?",
      "What are you bad at?",
      "areas of improvement",
      "What are you learning to do better?",
      "weaknesses",
    ],
    notFor: "What Rahul is exploring or building right now, which is the exploring entry.",
    answer: [
      "Two things. Leading a team: I hired my three designers, and now I am learning to grow them into leads of their own. One of them already leads marketing and prototyping.",
      "And working with AI: taking a creative idea and getting it built and in front of people as fast as possible.",
    ],
    next: ["lead", "ai", "goals"],
  },
  {
    id: "outside",
    question: "What do you do outside work?",
    chip: "Outside work?",
    examples: [
      "What are your hobbies?",
      "What do you do for fun?",
      "Tell me something personal",
      "What do you do on weekends?",
      "interests outside design",
    ],
    answer: ["I go to events, and I spend time with my family: my cousins and my nephew."],
    links: [{ label: "My event page", href: "/met" }],
    next: ["yamdrive", "videos", "contact"],
  },
  /* Batch one of the missed questions, from Rahul's answers on 26 November
     2026. A to F were drafted from the site and confirmed or corrected by
     him; the rest are his own words, tidied. Left out on purpose: in the
     change answer, that the product at work "is not moving forward", which
     reads badly on a public page his employer can see. */
  {
    id: "visual",
    question: "Do you do branding or visual design?",
    chip: "Branding and visual?",
    examples: [
      "Have you done branding?",
      "Can you design a logo?",
      "visual design skills",
      "Do you do brand identity?",
      "illustration or graphics?",
    ],
    notFor: "Design systems, which is the design system entry; motion, which is the motion entry.",
    answer: [
      "Yes, alongside product work. I made the brand for Chessmate, a Solana chess platform, and a visual explainer for Carrot DeFi, and I tested brand colours for the financial product at Equicomtech across mobile, the web app and the site.",
    ],
    links: [
      { label: "Chessmate", href: "/chessmate" },
      { label: "Carrot DeFi", href: "/carrot-defi" },
    ],
    next: ["motion", "designsystem", "work"],
  },
  {
    id: "motion",
    question: "Do you design motion and interactions?",
    chip: "Motion?",
    examples: [
      "Do you do animation?",
      "interaction design",
      "micro-interactions",
      "Do you prototype animations?",
      "motion design skills",
    ],
    notFor: "Branding and visual design, which is the visual entry.",
    answer: [
      "Yes, in every app I am building now. Most of it shows in AgentUX: loading, the dock, saving and deleting, even keyboard sounds. The trading game in Trade Lab is where it goes next.",
      "I also wrote a note on what Safari's Layers tab taught me about motion.",
    ],
    links: [
      { label: "AgentUX design", href: "/agentux/design" },
      { label: "Motion note", href: "/layers" },
    ],
    next: ["visual", "tools", "proudest"],
  },
  {
    id: "aiproducts",
    question: "How do you think about AI features in products?",
    chip: "AI in products?",
    examples: [
      "How should AI show up in a product?",
      "Have you designed AI features?",
      "AI features for users",
      "AI UX",
      "What is your take on AI in products?",
    ],
    notFor: "How Rahul uses AI tools in his own work, which is the AI entry.",
    answer: [
      "Honestly, I am still learning where AI features truly help the user. Most of what I build today runs on plain logic, not AI.",
      "My starting point is written up across six products and four kinds of user: AI output should be additive, attributed, and honest about being uncertain.",
    ],
    links: [{ label: "AI in products", href: "/ai-design" }],
    next: ["ai", "exploring", "agentux"],
  },
  {
    id: "writing",
    question: "Do you write?",
    chip: "Do you write?",
    examples: [
      "Do you have a blog?",
      "Do you write articles?",
      "Where can I read your thoughts?",
      "Medium posts?",
      "notes",
    ],
    notFor: "Videos and talks, which is the videos entry.",
    answer: [
      "Not much yet. I make videos instead: builds, product breakdowns and lessons. There are a few notes on the site, on design engineering, motion, when not to code a design, and AI in products, and writing more is on my list.",
    ],
    links: [
      { label: "Videos", href: "/videos" },
      { label: "Design engineering note", href: "/design-engineering-is-a-spectrum" },
    ],
    next: ["videos", "aiproducts", "motion"],
  },
  {
    id: "tools",
    question: "Have you built tools for designers?",
    chip: "Tools you built?",
    examples: [
      "What internal tools have you made?",
      "Have you built tools for your team?",
      "design tooling",
      "Do you build your own tools?",
    ],
    notFor: "The design software Rahul uses, such as Figma, which is the Figma entry.",
    answer: [
      "Yes, a few, all used for real work. AgentUX holds my team's references, Rahnotate lets people leave feedback on HTML prototypes, and the Trading Graphics App hands assets from design to developers. YamVideo and YamDraw are the apps I make my videos with.",
    ],
    links: [
      { label: "AgentUX", href: "/agentux" },
      { label: "Rahnotate", href: "/rahnotate" },
      { label: "YamVideo and YamDraw", href: "/yamvideo" },
    ],
    next: ["agentux", "graphics", "proudest"],
  },
  {
    id: "dashboards",
    question: "Have you designed dashboards or data-heavy UI?",
    chip: "Dashboards?",
    examples: [
      "data visualization experience",
      "complex tables and charts",
      "analytics dashboards",
      "data heavy screens",
      "enterprise dashboards",
    ],
    notFor: "B2B SaaS in general, which is the B2B entry, or Deriverse on its own, which has its own entry.",
    answer: [
      "Yes. Deriverse is a trading analytics dashboard with a journal and portfolio analysis, and at Entytle I designed the executive dashboard for industrial OEMs: where every machine they sold is, when it needs service and what that service is worth.",
    ],
    links: [
      { label: "Deriverse", href: "/deriverse" },
      { label: "Entytle", href: "/entytle" },
    ],
    next: ["deriverse", "b2b", "fintech"],
  },
  {
    id: "whychange",
    question: "Why are you looking for a change?",
    chip: "Why a change?",
    examples: [
      "Why are you leaving your job?",
      "Are you leaving your company?",
      "Why do you want to leave Equicomtech?",
      "Why switch jobs?",
      "What do you want from your next role?",
      "Why now?",
    ],
    notFor:
      "Whether Rahul is open to roles and which ones, which is the open to roles entry; long term goals, which is the goals entry.",
    answer: [
      "To learn faster and grow into a better, stable position. Equicomtech is a good place, and I have learned a lot there.",
      "What I want next is pace: a team that launches fast, releases often, gets users and feedback quickly, and grows fast enough to push me past my own limits.",
    ],
    next: ["open", "goals", "compensation"],
  },
  {
    id: "proudest",
    question: "Which project are you proudest of?",
    chip: "Proudest project?",
    examples: [
      "What is your best project?",
      "What are you most proud of?",
      "favourite project",
      "biggest achievement",
    ],
    notFor: "A tour of all Rahul's work, which is the work entry; why he is a good hire, which is the strengths entry.",
    answer: [
      "AgentUX first. I built it from nothing, and my whole team works in it every day. Then YamDrive, my first app on the App Store.",
      "And the one I am most excited about is the trading game I am building in Trade Lab. It is the most visual thing I have made, and the animation and motion are still to come.",
    ],
    links: [
      { label: "AgentUX", href: "/agentux" },
      { label: "YamDrive", href: "/yamdrive" },
    ],
    next: ["agentux", "yamdrive", "motion"],
  },
  {
    id: "mistakes",
    question: "What is a mistake you learned from?",
    chip: "A mistake?",
    examples: [
      "Tell me about a failure",
      "What went wrong?",
      "biggest mistake",
      "What would you do differently?",
      "a time you failed",
    ],
    notFor: "What Rahul is working on getting better at, which is the growth entry.",
    answer: [
      "Two. Early on, one of my first hires was the wrong one, and it taught me to be clear about what good looks like from the first day.",
      "The other is that I did not track my own work for a long time. Now I do, and I built an internal app that measures how my design team delivers, from request to live.",
    ],
    next: ["lead", "growth", "process"],
  },
  {
    id: "disagree",
    question: "How do you handle disagreement with a PM or founder?",
    chip: "Disagreements?",
    examples: [
      "What if a stakeholder disagrees with your design?",
      "How do you handle conflict?",
      "pushback from developers",
      "When the founder wants something else",
      "How do you defend a design?",
    ],
    notFor: "Rahul's design process in general, which is the process entry.",
    answer: [
      "It happens a lot, so I have a habit for it: I make two versions. One follows what the stakeholders asked for, one follows my own taste, and I present both.",
      "The stakeholder picks. The one that is not picked I keep alive in my own collection, so the idea is not lost.",
    ],
    next: ["process", "lead", "success"],
  },
  {
    id: "success",
    question: "How do you know if a design worked?",
    chip: "Did it work?",
    examples: [
      "How do you measure design success?",
      "What metrics do you track?",
      "How do you measure impact?",
      "What impact did your work have?",
      "Do you use analytics?",
    ],
    notFor: "User research and usability tests, which is the research entry.",
    answer: [
      "First, the founder's intuition. Then how people actually use it, from Mixpanel and other analytics: what is working, what is not, and what to change next.",
    ],
    next: ["research", "process", "disagree"],
  },
  {
    id: "freelance",
    question: "How do you work as a freelancer or contractor?",
    chip: "Freelance terms?",
    examples: [
      "How much do you charge?",
      "day rate",
      "hourly rate",
      "Do you work on retainer?",
      "project pricing",
      "What are your freelance terms?",
    ],
    notFor:
      "Whether Rahul is open to freelance work at all, which is the open to roles entry; full-time pay and notice, which is the pay entry.",
    answer: [
      "On a monthly retainer, not by the hour. A month gives me room to put real time and care into a product, not just finish a list of screens.",
      "I can quote by project if that suits you better, but a retainer is where I do my best work. The amount depends on the scope, so email me and I will send a number.",
    ],
    email: true,
    next: ["contact", "compensation", "open"],
  },
  {
    id: "languages",
    question: "Which languages do you speak?",
    chip: "Languages?",
    examples: [
      "Do you speak English?",
      "Do you speak Hindi?",
      "Do you speak Telugu?",
      "spoken languages",
      "Can you communicate in English?",
    ],
    notFor: "Programming languages, which is the code entry.",
    answer: ["English, Telugu and Hindi."],
    next: ["remote", "contact", "who"],
  },
  {
    id: "inspiration",
    question: "Which designers or products inspire you?",
    chip: "Inspiration?",
    examples: [
      "Who inspires you?",
      "favourite designers",
      "favourite app",
      "Which apps do you admire?",
      "design influences",
      "Whose work do you follow?",
    ],
    notFor: "Life outside work, which is the outside work entry.",
    answer: [
      "No fixed list. Benji is one designer on X whose work I really like. For products, CRED, for how simple it keeps things.",
      "Right now I am learning backwards, from 2000s design. It was interactive and expressive. Flat design made things simpler, but flat is easy to make now, and the craft went out of it. I want to bring that craft back.",
    ],
    next: ["motion", "visual", "exploring"],
  },
  /* Batch two of the missed questions, from Rahul's picks on 27 November
     2026: good design, take-home tasks, call hours and his setup. "Which
     laptop do you use?" was left unanswered on purpose until now; the eval's
     coverage check moves to a question that still has no answer. */
  {
    id: "gooddesign",
    question: "What is good design to you?",
    chip: "Good design?",
    examples: [
      "What is your design philosophy?",
      "How do you define good design?",
      "What makes a design good?",
      "design principles",
      "your design taste",
    ],
    notFor:
      "Rahul's design process, which is the process entry; designers or products that inspire him, which is the inspiration entry.",
    answer: [
      "Simple for the person using it, with real craft underneath: the motion, the feel, the details flat design dropped.",
    ],
    next: ["inspiration", "motion", "process"],
  },
  {
    id: "takehome",
    question: "Do you do take-home design tasks?",
    chip: "Take-home tasks?",
    examples: [
      "Would you do a design assignment?",
      "Can you do a test task?",
      "design challenge",
      "Are you open to an assignment?",
      "take home test",
    ],
    notFor: "Freelance or contract work, which is the freelance entry.",
    answer: [
      "Yes, if it is scoped to a day or two. I did one for Arvow: a redesign of the Keyword Magic Tool in SearchAtlas.",
    ],
    links: [{ label: "The Arvow task", href: "/arvow" }],
    next: ["process", "work", "contact"],
  },
  {
    id: "hours",
    question: "What hours are you available for calls?",
    chip: "Call hours?",
    examples: [
      "What is your time zone?",
      "timezone",
      "Can you join calls in US hours?",
      "Do you overlap with Europe?",
      "When can we meet?",
      "working hours",
    ],
    notFor: "Where Rahul is based and whether he works remotely or would relocate, which is the remote entry.",
    answer: ["I am on IST, and flexible: evenings work for calls with the US, and my afternoons overlap with Europe."],
    next: ["remote", "contact", "compensation"],
  },
  {
    id: "setup",
    question: "What is your setup?",
    chip: "Your setup?",
    examples: [
      "Which laptop do you use?",
      "What computer do you use?",
      "Mac or Windows?",
      "your gear",
      "What hardware do you work on?",
    ],
    notFor: "Design software and tools, which is the Figma entry.",
    answer: ["Two 14-inch MacBooks: an M1 and an M5 Pro. I draw on an iPad, in YamDraw."],
    links: [{ label: "YamVideo and YamDraw", href: "/yamvideo" }],
    next: ["figma", "tools", "videos"],
  },
];

/** Chips shown on an empty thread and after a miss. Order is the order shown. */
export const suggestedAskIds: readonly string[] = ["now", "work", "lead", "fintech", "open"];

const byId = new Map(askAnswers.map((entry) => [entry.id, entry]));

export function getAskAnswer(id: string): AskAnswer | undefined {
  return byId.get(id);
}

/** The entry written about a site path. The longest `pages` match wins, so
 *  /ui/mobile finds the mobile entry before /ui finds the work entry, and
 *  /agentux/decisions still finds AgentUX. */
export function getAskAnswerForPath(path: string): AskAnswer | undefined {
  let best: { entry: AskAnswer; length: number } | undefined;
  for (const entry of askAnswers) {
    for (const page of entry.pages ?? []) {
      const matches = path === page || path.startsWith(`${page}/`);
      if (matches && (!best || page.length > best.length)) best = { entry, length: page.length };
    }
  }
  return best?.entry;
}

/** What an empty thread offers on a path. A page with its own entry puts that
 *  question first, so the panel on /agentux opens on "What is AgentUX?" and a
 *  visitor sees it knows the page before they type. Nothing is dropped: the
 *  usual five follow, minus the page's own entry if it is one of them. */
export function suggestedAskIdsFor(path: string | null): readonly string[] {
  const own = path ? getAskAnswerForPath(path)?.id : undefined;
  return own ? [own, ...suggestedAskIds.filter((id) => id !== own)] : suggestedAskIds;
}

/** What the panel renders for an entry: everything except what only the router
 *  reads. The route and a chip pick both go through this, so a routed answer
 *  and a picked one look the same. */
export type AskPublicAnswer = Pick<
  AskAnswer,
  "id" | "question" | "answer" | "links" | "linksLabel" | "email" | "next" | "work"
> & {
  /** The follow-ups with their labels, set only on a page with answers of its
   *  own (`askServerAnsweredPages`): there `next` can name an entry this bank
   *  does not have, so the panel could not label it. */
  nextChips?: readonly AskChipLabel[];
};

/** A chip: an entry id and the question it shows. */
export type AskChipLabel = { id: string; question: string };

export function toPublicAnswer(entry: AskAnswer): AskPublicAnswer {
  const { id, question, answer, links, linksLabel, email, next, work } = entry;
  return { id, question, answer, links, linksLabel, email, next, work };
}

/**
 * Pages where some answers are written for that page alone, kept on the
 * server in `ask-page-answers.ts` (November 2026, for /for/nik). On one of
 * these, the panel sends every chip pick to `/api/ask` instead of answering it
 * from this bank, because the bank's answer may not be the page's. Only the
 * paths ship to the browser; the answers stay with the server, like the page
 * lines in `ask-page-context.ts`.
 */
export const askServerAnsweredPages = ["/for/nik"] as const;
export type AskServerAnsweredPage = (typeof askServerAnsweredPages)[number];

export function hasServerAnswers(path: string | null | undefined): path is AskServerAnsweredPage {
  return Boolean(path && (askServerAnsweredPages as readonly string[]).includes(path));
}

export function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

/**
 * Replies the client can give without a network call. Greetings and thanks are
 * not questions about Rahul, and sending them to the router would only spend a
 * request to learn that. Kept deliberately tiny: anything with content goes to
 * the model.
 */
/**
 * "Anything else?" and its kin, asked after an answer. They lean entirely on
 * the last answer, and the honest reply is a list of what else is written, so
 * the panel answers them itself from that answer's `next`. Sent to Jev they
 * came back as a guess at the last answer's first subject (AgentUX after the
 * work answer, closest at 0.48), which is not what was asked.
 */
export function isMoreRequest(text: string): boolean {
  const t = text.trim().toLowerCase().replace(/[!.?,\s]+$/g, "");
  return /^(and\s+)?(anything|what|something|any)\s+(else|more)(\s+(there|to (see|know|ask)))?$|^(more|go on|and)$/.test(t);
}

export function matchLocalReply(text: string): string[] | null {
  const t = text.trim().toLowerCase().replace(/[!.?,\s]+$/g, "");
  if (/^(hi|hii+|hello|hey|heya|yo|hola|namaste|good (morning|afternoon|evening)|sup|what'?s up)(\s+(there|rahul))?$/.test(t)) {
    return ["Hi. Ask me anything about my work, my team, or how I design. If I have not written an answer, I will say so."];
  }
  if (/^(thanks|thank you|thankyou|thx|ty|cheers|great,? thanks|perfect,? thanks)(\s+(rahul|a lot|so much))?$/.test(t)) {
    return ["Anytime. If something is missing here, email me and I will answer directly."];
  }
  if (/^(bye|goodbye|see you|see ya|ciao|later)$/.test(t)) {
    return ["Bye. The CV and my email are one tap away if you want to pick this up later."];
  }
  return null;
}
