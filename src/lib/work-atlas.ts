export type WorkPlatform = "Mobile" | "Web" | "iPad/Desktop" | "Prototype";
export type WorkSector = "B2B" | "B2C" | "B2B2C" | "Internal Tool";
export type WorkIndustry =
  | "AI"
  | "OEM"
  | "Healthcare"
  | "EdTech"
  | "Fitness"
  | "Crypto"
  | "Fintech"
  | "Community"
  | "Gaming"
  | "Music";
export type WorkSkill =
  | "UI"
  | "UX"
  | "Brand"
  | "Design Systems"
  | "3D"
  | "Dev"
  | "Research"
  | "Leadership";
export type WorkNdaStatus = "Public" | "NDA Safe" | "Gated" | "Private";
export type WorkEngagement =
  | "Employer"
  | "Freelance"
  | "Concept"
  | "Personal"
  | "Community"
  | "Internal";

export type WorkAtlasImage = {
  src: string;
  alt: string;
  ratio?: string;
  /** Short human title for this one screen, e.g. "Choosing a buddy". Consumers
   *  that need a caption prefer this and fall back to deriving one from `alt`;
   *  `/ui/mobile` names its canvas cards this way. Worth setting whenever the
   *  screen is a step in a flow, where a derived title reads as a description
   *  rather than as a name. */
  label?: string;
};

export type WorkAtlasArtifact = {
  id: string;
  title: string;
  project: string;
  company?: string;
  period: string;
  summary: string;
  engagement?: WorkEngagement;
  role: string;
  team?: string;
  platforms: WorkPlatform[];
  sectors: WorkSector[];
  industries: WorkIndustry[];
  skills: WorkSkill[];
  ndaStatus: WorkNdaStatus;
  images: WorkAtlasImage[];
  href?: string;
  proof?: string;
  primary?: boolean;
  /** Whether these images are interface screens. Brand work belongs in the atlas
   *  but not on the /ui canvas, which is a canvas of screens: a poster and a logo
   *  lockup have no interface in them. Defaults to true. */
  canvas?: boolean;
};

export const workPlatformOrder: WorkPlatform[] = [
  "Mobile",
  "Web",
  "iPad/Desktop",
  "Prototype",
];

export const workSectorOrder: WorkSector[] = [
  "B2B",
  "B2C",
  "B2B2C",
  "Internal Tool",
];

export const workIndustryOrder: WorkIndustry[] = [
  "Crypto",
  "Fintech",
  "AI",
  "OEM",
  "Healthcare",
  "EdTech",
  "Fitness",
  "Community",
  "Gaming",
  "Music",
];

export const workSkillOrder: WorkSkill[] = [
  "UX",
  "UI",
  "Brand",
  "Design Systems",
  "Research",
  "Leadership",
  "Dev",
  "3D",
];

export const workAtlasArtifacts: WorkAtlasArtifact[] = [
  {
    id: "fitness-workout-app-mobile-concept",
    title: "Fitness Workout App",
    project: "Fitness Workout App",
    period: "2024",
    summary:
      "A B2C fitness mobile concept with a home screen for overall workout stats and a schedule screen for planned workouts.",
    engagement: "Concept",
    role: "Concept designer",
    platforms: ["Mobile"],
    sectors: ["B2C"],
    industries: ["Fitness"],
    skills: ["UX", "UI"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/Fitness Workout App/Screens/01-home.webp",
        alt: "Fitness workout app home screen showing overall workout stats",
        ratio: "786 / 1704",
      },
      {
        src: "/portfolio/Fitness Workout App/Screens/02-workout-schedule.webp",
        alt: "Fitness workout app schedule screen showing planned workouts",
        ratio: "786 / 1704",
      },
    ],
    primary: true,
  },
  {
    /* The joining assignment at Detrix, not shipped product work, and the only
       artifact on this site that uses the Music industry: that tag has existed
       in the union since the atlas was written with nothing pointing at it.
       Filed under Detrix rather than as its own project because the screens
       carry the Detrix wordmark and no separate product mark.

       Worth saying plainly in the summary rather than leaving it to be inferred:
       an assignment presented as shipped work is the kind of thing a reference
       call catches. The design decisions in it stand on their own.

       Every alt below says "dark" deliberately. `inferTone` in mobile-screens.ts
       reads the alt to tint the canvas card, and this is a dark product. */
    id: "dmusic-detrix-web3-music",
    title: "DMusic",
    project: "Detrix",
    company: "Detrix",
    period: "2020-2022",
    summary:
      "DMusic, a decentralised music platform, designed as the joining assignment at Detrix. A streaming web app with a social layer rather than a catalogue one: tracks carry repost and play counts, and every track can be reposted, liked or shared from the row it sits in.",
    engagement: "Employer",
    role: "UI/UX Designer",
    platforms: ["Web"],
    sectors: ["B2C"],
    industries: ["Music", "Crypto"],
    skills: ["UX", "UI"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/DMusic/Screens/01-onboarding-genres.webp",
        alt: "DMusic onboarding on a dark purple ground, asking a new listener to choose the genres they like from eight options",
        ratio: "2880 / 1620",
        label: "Onboarding, picking genres",
      },
      {
        src: "/portfolio/DMusic/Screens/02-library.webp",
        alt: "DMusic library in dark mode, showing liked songs with repost and play counts beside the listener's playlists",
        ratio: "2880 / 2762",
        label: "My Library",
      },
      {
        src: "/portfolio/DMusic/Screens/03-edit-playlist.webp",
        alt: "DMusic dark edit-playlist screen",
        ratio: "2880 / 2105",
        label: "Editing a playlist",
      },
      {
        src: "/portfolio/DMusic/Screens/04-artist-profile.webp",
        alt: "DMusic artist profile in dark mode, as a listener visiting it sees it",
        ratio: "2880 / 3810",
        label: "An artist, as a listener sees them",
      },
      {
        src: "/portfolio/DMusic/Screens/05-user-profile.webp",
        alt: "DMusic listener profile in dark mode",
        ratio: "2880 / 3213",
        label: "The listener's own profile",
      },
    ],
    primary: true,
  },
  {
    /* This entry described "a DeFi mobile screen" because one mobile screen was
       all it had. Four desktop captures later, Proteus is an on-chain analytics
       terminal: protocols by TVL, an NFT collection table, market dominance,
       live gas, and a command palette whose results split into charts, projects
       and predictions.
     *
     * Two things in it are worth more than the dashboard. The palette footer
     * reads "Type ⌥ trigger AI assistent", which makes this Rahul's earliest AI
     * interface work by several years, well before AgentUX or the Entytle Newton
     * panel. And gas is priced as travel: Walking, Speed Bike and Future Car at
     * 31, 32 and 34 gwei, which turns a unit nobody holds in their head into an
     * intuition about speed.
     *
     * Not to be confused with the Proteus on /wiki's C3 track, a separate
     * Yamparala portfolio experiment at proteus.defitriangle.xyz that shares the
     * name. */
    id: "proteus-detrix-defi-mobile",
    title: "Proteus",
    project: "Proteus",
    company: "Detrix",
    period: "2021-2022",
    summary:
      "An on-chain analytics terminal from the Detrix years: protocols by TVL, NFT collections, market dominance and live gas, searched through a command palette that scopes results into charts, projects and predictions and carries an AI assistant on a keyboard trigger.",
    engagement: "Employer",
    role: "Designer",
    platforms: ["Mobile", "Web"],
    sectors: ["B2C"],
    industries: ["Crypto", "Fintech", "AI"],
    skills: ["UX", "UI"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/Proteus Detrix/Screens/01-uniswap-defi-open.webp",
        alt: "Proteus DeFi screen showing user DeFi state and market information",
        ratio: "780 / 1690",
        label: "DeFi, on mobile",
      },
      {
        src: "/portfolio/Proteus Detrix/Screens/02-search-recent-and-suggestions.webp",
        alt: "The Proteus command palette before a query, offering recent searches each individually clearable and a row of suggestion chips",
        ratio: "2268 / 1240",
        label: "Before you type",
      },
      {
        src: "/portfolio/Proteus Detrix/Screens/03-search-1.webp",
        alt: "Search results in the Proteus command palette",
        ratio: "2268 / 1240",
        label: "Searching",
      },
      {
        src: "/portfolio/Proteus Detrix/Screens/04-search-2.webp",
        alt: "A further state of search in the Proteus command palette",
        ratio: "2268 / 1240",
        label: "Searching, further",
      },
      {
        src: "/portfolio/Proteus Detrix/Screens/05-search-scoped-results.webp",
        alt: "Proteus command palette with results scoped across all results, charts, projects and predictions, and a footer hint that a keyboard shortcut triggers the AI assistant",
        ratio: "2268 / 1240",
        label: "Scoped results, and an AI trigger",
      },
    ],
    primary: true,
  },
  {
    /* The patient's way in, and the first of the two human gates the Synclo
       solution architecture draws: symptoms are confirmed by the patient before
       the model ever sees them. Screen 04 is that gate, rendered.

       A mobile web flow at synclo.io/checkin rather than an app, white-labelled
       per hospital, which is why the captures carry Ankura branding over
       "Powered by Synclo.io". Language selection comes before anything clinical.

       Screen 06 is filed here provisionally: it is patient-facing waiting, but
       its Profile/Learn nav matches no other Synclo app, so it may belong to a
       product not yet identified. */
    id: "synclo-checkin-triage",
    title: "Synclo Check In",
    project: "Synclo",
    company: "Synclo (ex-Detrix)",
    period: "2020-2022",
    summary:
      "The patient triage flow that opens a Synclo visit: pick a language, name your concerns, answer follow-ups per concern, then read back exactly what will reach the clinician before it is sent. Mobile web, white-labelled per hospital.",
    engagement: "Employer",
    role: "Designer",
    platforms: ["Mobile"],
    sectors: ["B2B2C"],
    industries: ["Healthcare"],
    skills: ["UX", "UI"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/Synclo/Check In/Screens/01-language.webp",
        alt: "Synclo Check In asking the patient to choose a preferred language before anything clinical, co-branded with the hospital",
        ratio: "593 / 1283",
        label: "Language first",
      },
      {
        src: "/portfolio/Synclo/Check In/Screens/02-concerns.webp",
        alt: "Check In asking what is your concern, with searchable categories and a checklist of common symptoms",
        ratio: "593 / 1283",
        label: "What is your concern",
      },
      {
        src: "/portfolio/Synclo/Check In/Screens/03-questions.webp",
        alt: "Check In asking how long the patient has had a fever, with the selected concerns shown as removable chips above",
        ratio: "590 / 1280",
        label: "Follow-ups per concern",
      },
      {
        src: "/portfolio/Synclo/Check In/Screens/04-summary.webp",
        alt: "Check In reading back the captured details, concerns and answers for the patient to verify before they are sent on",
        ratio: "590 / 1280",
        label: "The patient confirms it",
      },
      {
        src: "/portfolio/Synclo/Check In/Screens/05-waiting.webp",
        alt: "Check In waiting area screen counting down the wait with the queue position and a visit overview from check-in through to discharge",
        ratio: "590 / 1280",
        label: "The queue, patient side",
      },
      {
        src: "/portfolio/Synclo/Check In/Screens/06-waiting-room-allotment.webp",
        alt: "Patient waiting screen showing minutes until a room is allotted, above an hourly chart of how busy the clinic usually is",
        ratio: "590 / 1278",
        label: "How busy it usually is",
      },
    ],
    primary: true,
  },
  {
    /* The nurse's seat at the same queue the doctor composes as a board and the
       patient watches as a countdown. Three roles, one mechanism.

       Screen 03 is the quiet standout: every field group states which product in
       the estate last wrote it and when, so a nurse can see whether a fact came
       from NMS, from Check-In or from the patient's own app. */
    id: "synclo-nms",
    title: "Synclo NMS",
    project: "Synclo",
    company: "Synclo (ex-Detrix)",
    period: "2020-2022",
    summary:
      "The Nurse Management System, on desktop web. The live queue with wait time and throughput, patients expandable into no-show, reschedule and record-vitals actions, and a patient record that names which product last wrote each field.",
    engagement: "Employer",
    role: "Designer",
    platforms: ["Web", "Mobile"],
    sectors: ["B2B"],
    industries: ["Healthcare"],
    skills: ["UX", "UI"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/Synclo/NMS/Screens/01-home.webp",
        alt: "Synclo NMS home",
        ratio: "2271 / 1362",
        label: "Home",
      },
      {
        src: "/portfolio/Synclo/NMS/Screens/02-live-queue.webp",
        alt: "NMS live queue showing current queue length, average wait and throughput above a searchable, reorderable patient list with a hold-queue control",
        ratio: "2271 / 1344",
        label: "The queue, nurse side",
      },
      {
        src: "/portfolio/Synclo/NMS/Screens/03-patient-summary.webp",
        alt: "NMS patient summary where each block of details names the product that last updated it and when",
        ratio: "2271 / 1361",
        label: "Where each fact came from",
      },
      /* Patient Workspace: the patient's phone, a screen set inside NMS rather
         than a product of its own. */
      {
        src: "/portfolio/Synclo/NMS/Patient Workspace/01-home.webp",
        alt: "A patient's home showing the next appointment with its hospital and doctor, recent prescriptions as documents, and a book-an-appointment action",
        ratio: "593 / 1283",
        label: "Patient Workspace, home",
      },
      {
        src: "/portfolio/Synclo/NMS/Patient Workspace/02-appointments.webp",
        alt: "Upcoming appointments marked virtual or walk-in, with a join-call control that says it enables fifteen minutes before, above past appointments",
        ratio: "593 / 1283",
        label: "Upcoming and past",
      },
      {
        src: "/portfolio/Synclo/NMS/Patient Workspace/03-book.webp",
        alt: "Booking an appointment in the Synclo patient app",
        ratio: "593 / 1283",
        label: "Book",
      },
      {
        src: "/portfolio/Synclo/NMS/Patient Workspace/04-appointment.webp",
        alt: "An appointment's detail in the Synclo patient app",
        ratio: "590 / 1280",
        label: "An appointment",
      },
      {
        src: "/portfolio/Synclo/NMS/Patient Workspace/05-after-video-call.webp",
        alt: "After a virtual consultation, the visit shown as a progress track running virtual call, e-prescription, advice tests and follow up",
        ratio: "590 / 1280",
        label: "What happens next",
      },
      {
        src: "/portfolio/Synclo/NMS/Patient Workspace/06-e-prescription.webp",
        alt: "An e-prescription in the Synclo patient app",
        ratio: "590 / 1280",
        label: "E-prescription",
      },
      {
        src: "/portfolio/Synclo/NMS/Patient Workspace/07-patient-reports.webp",
        alt: "Patient reports in the Synclo patient app",
        ratio: "590 / 1280",
        label: "Reports",
      },
      {
        src: "/portfolio/Synclo/NMS/Patient Workspace/08-members.webp",
        alt: "A profile sheet switching between the patient's own record and a family member's, with an option to add a new member",
        ratio: "593 / 1283",
        label: "The family's records too",
      },
      {
        src: "/portfolio/Synclo/NMS/Patient Workspace/09-workspace.webp",
        alt: "The workspace tab of the Synclo patient app",
        ratio: "593 / 1283",
        label: "Patient Workspace",
      },
    ],
    primary: true,
  },
  {
    /* The clinical workspace on iPad, and the artifact that carries the AI
       argument furthest. Screens 06 and 07 sit inside the consultation sequence
       rather than beside it: symptoms are captured, the model returns three
       candidate diagnoses with probability scores, a doctor picks one, and only
       then does treatment unlock. That is the second of the two human gates the
       Synclo solution architecture draws.

       Formerly two folders, In Clinic and Clinic Workspace, merged on Rahul's
       confirmation that they are one product, and renumbered as a clinician's
       day rather than as two lists stitched together.

       Alt text is rich where I have read the screen and deliberately plain where
       I have not. A description invented from a filename is worse than a short
       true one, because a screen reader speaks it as fact. */
    id: "synclo-in-clinic",
    title: "Synclo In Clinic",
    project: "Synclo",
    company: "Synclo (ex-Detrix)",
    period: "2020-2022",
    summary:
      "The clinical workspace: a practice dashboard, patient records, and a consultation that runs symptoms into an AI-proposed diagnosis a doctor confirms before prescribing. Plus referrals in and out, billing, certificates and messaging.",
    engagement: "Employer",
    role: "Designer",
    platforms: ["iPad/Desktop"],
    sectors: ["B2B"],
    industries: ["Healthcare", "AI"],
    skills: ["UX", "UI", "Research"],
    ndaStatus: "Public",
    images: [
      { src: "/portfolio/Synclo/In Clinic/Screens/01-dashboard.webp", alt: "Practice performance metrics: an activity heatmap by day and hour, new against repeat patient visits, and top-ten tables for diagnoses, medications and advised tests", ratio: "1794 / 1620", label: "How the practice is running" },
      { src: "/portfolio/Synclo/In Clinic/Screens/02-analytics-expanded.webp", alt: "A weekly registration table expanded, with an AI insights panel beneath it that bolds each observed fact and hedges each interpretation", ratio: "1253 / 1053", label: "Insights, hedged where they are guesses" },
      { src: "/portfolio/Synclo/In Clinic/Screens/03-search.webp", alt: "Search results in the Synclo clinical workspace", ratio: "1436 / 1263", label: "Search" },
      { src: "/portfolio/Synclo/In Clinic/Screens/04-patient-profile.webp", alt: "A patient profile in the Synclo clinical workspace", ratio: "1794 / 1386", label: "Patient profile" },
      { src: "/portfolio/Synclo/In Clinic/Screens/05-consultation-symptoms.webp", alt: "Consultation capture, with suggested symptoms and suggested diagnoses the doctor selects from, and a panel to mark each one as to rule out, suspected or follow up", ratio: "4 / 3", label: "Symptoms and findings" },
      { src: "/portfolio/Synclo/In Clinic/Screens/06-ai-diagnosis.webp", alt: "Three candidate diagnoses from Synclo AI with probability scores of 80, 50 and 30 percent, as radio options the doctor must choose between before treatment unlocks", ratio: "1794 / 1253", label: "Three candidates, the doctor picks" },
      { src: "/portfolio/Synclo/In Clinic/Screens/07-ai-treatment.webp", alt: "Recommended medicines the doctor ticks, unticks or deletes, beside an intake panel whose plain-English preview composes from the dosage, frequency, duration and timing chosen", ratio: "1794 / 1556", label: "Recommended, then curated" },
      { src: "/portfolio/Synclo/In Clinic/Screens/08-consultation-treatment.webp", alt: "The treatment tab of a Synclo consultation", ratio: "4 / 3", label: "Treatment" },
      { src: "/portfolio/Synclo/In Clinic/Screens/09-consultation-vaccination.webp", alt: "The vaccination tab of a Synclo consultation", ratio: "4 / 3", label: "Vaccination" },
      { src: "/portfolio/Synclo/In Clinic/Screens/10-medical-history.webp", alt: "A medical history list of all patients in the Synclo clinical workspace", ratio: "1686 / 1409", label: "Medical history" },
      { src: "/portfolio/Synclo/In Clinic/Screens/11-certificate.webp", alt: "Certificate issuing in the Synclo clinical workspace", ratio: "4 / 3", label: "Certificates" },
      { src: "/portfolio/Synclo/In Clinic/Screens/12-referrals.webp", alt: "The referrals inbox with waitlist, received and sent tabs, a referral list on the left and its clinical detail on the right ending in decline or accept", ratio: "1809 / 1325", label: "Referrals in" },
      { src: "/portfolio/Synclo/In Clinic/Screens/13-referral-received.webp", alt: "Received referrals as a pipeline board running referral received, contacting patient, scheduled, completed and follow-up required", ratio: "1794 / 1253", label: "Referrals as a pipeline" },
      { src: "/portfolio/Synclo/In Clinic/Screens/14-referrals-web-kanban.webp", alt: "The same referral pipeline board rendered in a desktop browser rather than on iPad", ratio: "2268 / 1473", label: "The same board, on the web" },
      { src: "/portfolio/Synclo/In Clinic/Screens/15-referral-web.webp", alt: "A referral in the desktop web build of the Synclo clinical workspace", ratio: "2268 / 1473", label: "Referral, web" },
      { src: "/portfolio/Synclo/In Clinic/Screens/16-billing-referring-doctor.webp", alt: "Billing with a referring doctor added, in the Synclo clinical workspace", ratio: "4 / 3", label: "Billing" },
      { src: "/portfolio/Synclo/In Clinic/Screens/17-messages.webp", alt: "Messaging in the Synclo clinical workspace", ratio: "4 / 3", label: "Messages" },
    ],
    primary: true,
  },
  {
    /* Tenancy and permissions for the whole estate: QMS, NMS and Labs as
       products an organisation buys, with a per-user access matrix over them.
       The only artifact on this site that is about administering software rather
       than using it. */
    id: "synclo-admin",
    title: "Synclo Admin",
    project: "Synclo",
    company: "Synclo (ex-Detrix)",
    period: "2020-2022",
    summary:
      "The admin console for a hospital's Synclo tenancy: which products the organisation has, who is on them, and a per-user matrix granting User, Admin or View Only on each one.",
    engagement: "Employer",
    role: "Designer",
    platforms: ["Web"],
    sectors: ["B2B"],
    industries: ["Healthcare"],
    skills: ["UX", "UI"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/Synclo/Admin/Screens/01-login.webp",
        alt: "Synclo admin console sign-in",
        ratio: "2268 / 1473",
        label: "Sign in",
      },
      {
        src: "/portfolio/Synclo/Admin/Screens/02-product-access.webp",
        alt: "Synclo admin product list with a user panel open, granting User, Admin or View Only access per product across QMS, NMS and Labs",
        ratio: "2268 / 1473",
        label: "Access, per product per role",
      },
    ],
    primary: true,
  },
  {
    id: "synclo-patients-app-mobile",
    title: "Patients App",
    project: "Synclo",
    company: "Synclo (ex-Detrix)",
    period: "2020-2022",
    summary:
      "A Synclo patient mobile app flow where patients can check appointments, reports, prescriptions, insurance, and log health conditions.",
    engagement: "Employer",
    role: "Designer",
    platforms: ["Mobile"],
    sectors: ["B2B2C"],
    industries: ["Healthcare"],
    skills: ["UX", "UI"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/Synclo/Patients App/Screens/01-hospital.webp",
        alt: "Patients App hospital screen with appointments, reports, prescriptions, and insurance entry points",
        ratio: "786 / 1702",
      },
      {
        src: "/portfolio/Synclo/Patients App/Screens/02-reports.webp",
        alt: "Patients App reports screen opened from the hospital screen",
        ratio: "786 / 1702",
      },
      {
        src: "/portfolio/Synclo/Patients App/Screens/03-log-health.webp",
        alt: "Patients App log health screen for entering health condition updates",
        ratio: "786 / 1702",
      },
    ],
    primary: true,
  },
  {
    id: "synclo-doctor-app-mobile",
    title: "Doctor App",
    project: "Synclo",
    company: "Synclo (ex-Detrix)",
    period: "2020-2022",
    summary:
      "A Synclo doctor mobile home screen for clinic context and OPD case visibility.",
    engagement: "Employer",
    role: "Designer",
    platforms: ["Mobile"],
    sectors: ["B2B"],
    industries: ["Healthcare"],
    skills: ["UX", "UI"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/Synclo/Doctor App/Screens/01-doctor-home.webp",
        alt: "Doctor App home screen showing clinic information and OPD cases",
        ratio: "786 / 1702",
      },
    ],
    primary: true,
  },
  {
    id: "daxp-mobile-healthcare",
    title: "DaxP",
    project: "DaxP",
    period: "2024",
    summary:
      "A US-based healthcare mobile app freelance project covering medicine delivery status, AR pill identification, doctor role selection, and doctor login screens.",
    engagement: "Freelance",
    role: "Product designer",
    platforms: ["Mobile"],
    sectors: ["B2B2C"],
    industries: ["Healthcare"],
    skills: ["UX", "UI"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/DaxP/Screens/01-delivery-info.webp",
        alt: "DaxP medicine delivery info screen showing delivery status",
        ratio: "720 / 1686",
      },
      {
        src: "/portfolio/DaxP/Screens/02-ar-pill-identification-intro.webp",
        alt: "DaxP intro screen for AR pill identification",
        ratio: "781 / 1690",
      },
      {
        src: "/portfolio/DaxP/Screens/03-role-selection.webp",
        alt: "DaxP onboarding role selection screen for doctors",
        ratio: "780 / 1688",
      },
      {
        src: "/portfolio/DaxP/Screens/04-log-in.webp",
        alt: "DaxP doctor login screen",
        ratio: "780 / 1688",
      },
    ],
    primary: true,
  },
  {
    id: "personal-finance-app-mobile-concept",
    title: "Personal Finance App",
    project: "Personal Finance App",
    period: "2024",
    summary:
      "A B2C fintech mobile concept for tracking expenses, recent activity, saving jars, Indian and crypto watchlists, asset details, balances, investments, and recent exchanges.",
    engagement: "Concept",
    role: "Concept designer",
    platforms: ["Mobile"],
    sectors: ["B2C"],
    industries: ["Fintech", "Crypto"],
    skills: ["UX", "UI"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/Personal Finance App/Screens/01-finance-home.webp",
        alt: "Personal finance app home screen with expenses, recent activity, saving jars, and quick actions for incoming and outgoing entries",
        ratio: "780 / 1688",
      },
      {
        src: "/portfolio/Personal Finance App/Screens/02-explore-watchlist.webp",
        alt: "Personal finance app explore screen with Indian and crypto watchlists",
        ratio: "780 / 1688",
      },
      {
        src: "/portfolio/Personal Finance App/Screens/03-ethereum-details.webp",
        alt: "Ethereum asset details screen showing asset value over time with buy and sell quick actions",
        ratio: "720 / 1688",
      },
      {
        src: "/portfolio/Personal Finance App/Screens/04-crypto-dashboard.webp",
        alt: "Personal finance app dashboard showing balance, investment across crypto assets, and recent exchanges",
        ratio: "750 / 1688",
      },
    ],
    primary: true,
  },
  {
    id: "quizverse-edtech-mobile-concept",
    title: "QuizVerse",
    project: "QuizVerse",
    period: "2026",
    summary:
      "A B2C EdTech mobile concept that frames school subjects as quests. The first run introduces a turtle mascot, lets the learner pick a study buddy from four characters, then opens onto a subject picker, with hint cards available mid quiz.",
    engagement: "Concept",
    role: "Concept designer",
    platforms: ["Mobile"],
    sectors: ["B2C"],
    industries: ["EdTech"],
    skills: ["UX", "UI"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/QuizVerse/Splash Screen.webp",
        alt: "QuizVerse splash screen",
        ratio: "393 / 851",
        label: "Splash",
      },
      {
        src: "/portfolio/QuizVerse/Onboarding screen 1.webp",
        alt: "QuizVerse onboarding screen where a turtle mascot called Quizi introduces itself",
        ratio: "393 / 851",
        label: "Onboarding, meeting Quizi",
      },
      {
        src: "/portfolio/QuizVerse/Character Selection.webp",
        alt: "QuizVerse character selection screen headed Meet our Brainy Bunch, showing four animal characters",
        ratio: "393 / 851",
        label: "Choosing a buddy",
      },
      {
        src: "/portfolio/QuizVerse/Character Page.webp",
        alt: "QuizVerse character page introducing Bamboo the panda, with a short bio and a select button",
        ratio: "393 / 851",
        label: "The buddy introduces itself",
      },
      {
        src: "/portfolio/QuizVerse/Home Page.webp",
        alt: "QuizVerse home screen greeting the learner and offering eight subjects to quiz on",
        ratio: "393 / 851",
        label: "Home, picking a subject",
      },
      {
        src: "/portfolio/QuizVerse/Hint.webp",
        alt: "QuizVerse hint card explaining number prefixes, shown over a dimmed question",
        ratio: "395 / 853",
        label: "A hint, mid question",
      },
    ],
    primary: true,
  },
  {
    id: "marshmallow-kids-money-mobile-concept",
    title: "Marshmallow",
    project: "Marshmallow",
    period: "2026",
    summary:
      "A B2C EdTech and fintech mobile concept for children's money habits. Every surface is drawn twice, once for the child who earns and saves and once for the guardian who approves and reviews, so the same chore or balance reads correctly to both.",
    engagement: "Concept",
    role: "Concept designer",
    platforms: ["Mobile"],
    sectors: ["B2C"],
    industries: ["EdTech", "Fintech"],
    skills: ["UX", "UI"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/Marshmallow/Home - K.webp",
        alt: "Marshmallow home screen for a child, showing their total balance with claim, swap and withdraw actions",
        ratio: "393 / 852",
        label: "Home, the child's view",
      },
      {
        src: "/portfolio/Marshmallow/Home - M.webp",
        alt: "Marshmallow home screen for a guardian, showing the child's account total and a transaction history",
        ratio: "393 / 852",
        label: "Home, the guardian's view",
      },
      {
        src: "/portfolio/Marshmallow/Chores - K.webp",
        alt: "Marshmallow chores screen for a child, listing chores to do and what each one pays",
        ratio: "393 / 852",
        label: "Chores, earning it",
      },
      {
        src: "/portfolio/Marshmallow/Chores - M.webp",
        alt: "Marshmallow chores screen for a guardian, with completed chores waiting to be approved",
        ratio: "393 / 852",
        label: "Chores, approving it",
      },
      {
        src: "/portfolio/Marshmallow/Goals - K.webp",
        alt: "Marshmallow goals screen showing a savings goal drawn as a path climbing towards a bicycle",
        ratio: "393 / 852",
        label: "Goals, saving up",
      },
    ],
    primary: true,
  },
  {
    id: "coding-edtech-app-mobile-concept",
    title: "Coding EdTech App",
    project: "Coding EdTech App",
    period: "2024",
    summary:
      "A mobile concept for learning coding, covering onboarding role selection, lifetime-access paywall, paywall continuation, and user profile screens.",
    engagement: "Concept",
    role: "Concept designer",
    platforms: ["Mobile"],
    sectors: ["B2C"],
    industries: ["EdTech"],
    skills: ["UX", "UI"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/Coding EdTech App/Screens/01-onboarding-role-selection.webp",
        alt: "Coding EdTech app onboarding role selection screen",
        ratio: "393 / 852",
        label: "Onboarding, role selection",
      },
      {
        src: "/portfolio/Coding EdTech App/Screens/02-paywall.webp",
        alt: "Coding EdTech app lifetime access paywall screen",
        ratio: "393 / 852",
        label: "Lifetime access paywall",
      },
      {
        src: "/portfolio/Coding EdTech App/Screens/03-paywall-continued.webp",
        alt: "Coding EdTech app continued paywall screen",
        ratio: "393 / 852",
        label: "Paywall, continued",
      },
      {
        src: "/portfolio/Coding EdTech App/Screens/04-profile.webp",
        alt: "Coding EdTech app user profile screen",
        ratio: "393 / 852",
        label: "Learner profile",
      },
    ],
    primary: true,
  },
  {
    id: "cryptopool-mobile-on-off-ramp",
    title: "CryptoPool Mobile Checkout",
    project: "CryptoPool",
    period: "2024",
    summary:
      "A B2B crypto on/off-ramp product concept for adding pay-in-cryptocurrency checkout, buyer payment review, wallet or QR payment, and merchant transaction overview screens.",
    engagement: "Freelance",
    role: "Brand and product designer",
    platforms: ["Mobile"],
    sectors: ["B2B"],
    industries: ["Crypto", "Fintech"],
    skills: ["UX", "UI", "Brand"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/CryptoPool/Screens/01-crypto-checkout.webp",
        alt: "CryptoPool ecommerce checkout screen with Pay in Cryptocurrency as a payment method",
        ratio: "780 / 1688",
      },
      {
        src: "/portfolio/CryptoPool/Screens/02-payment-gateway.webp",
        alt: "CryptoPool payment gateway screen showing what the buyer is paying and which cryptocurrency is selected",
        ratio: "780 / 1688",
      },
      {
        src: "/portfolio/CryptoPool/Screens/03-qr-for-paying.webp",
        alt: "CryptoPool QR payment screen with copy address and Phantom wallet auto-deduct payment option",
        ratio: "780 / 1688",
      },
      {
        src: "/portfolio/CryptoPool/Screens/04-merchant-home-screen.webp",
        alt: "CryptoPool merchant mobile home screen with sales and cryptocurrency transaction overview",
        ratio: "750 / 1688",
      },
    ],
    primary: true,
  },
  {
    id: "equicom-competitor-analysis",
    title: "Chart Trading Benchmarks",
    project: "Trade Lab",
    period: "2025",
    summary:
      "Competitor-pattern analysis for chart trading across spot, options, futures, chart density, margin states, and mobile order entry.",
    role: "Designer and researcher",
    platforms: ["Mobile"],
    sectors: ["B2C"],
    industries: ["Crypto", "Fintech"],
    skills: ["UX", "Research"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/Trade Lab/research/backpack-mobile-chart-order-entry.webp",
        alt: "Backpack mobile chart and order-entry sheet, annotated with chart-first and percentage-sizing learnings",
        ratio: "2146 / 1294",
      },
      {
        src: "https://lpigdsgeqkhycvxsfpxe.supabase.co/storage/v1/object/public/screenshots/b68d7397-7e6c-4935-aacd-23b3026062f9/all-projects/1784622129803-Options-Scalper.png",
        alt: "Fyers options chart trading competitor reference",
        ratio: "818 / 1688",
      },
      {
        src: "https://lpigdsgeqkhycvxsfpxe.supabase.co/storage/v1/object/public/screenshots/b68d7397-7e6c-4935-aacd-23b3026062f9/all-projects/1784624500347-Tab-Mode.png",
        alt: "CoinDCX tab mode competitor reference",
        ratio: "897 / 1767",
      },
    ],
    href: "/trade-lab/research/chart-trading",
  },
  {
    id: "equicom-pnl-visualisation-research",
    title: "P&L Visualisation Benchmarks",
    project: "Trade Lab",
    period: "2026",
    summary:
      "Fyers reference studies of live position P&L curves and historical realised P&L calendars, covering risk thresholds, benchmarks, metrics, and daily outcomes.",
    role: "Designer and researcher",
    platforms: ["Web"],
    sectors: ["B2C"],
    industries: ["Crypto", "Fintech"],
    skills: ["UX", "Research"],
    ndaStatus: "Public",
    images: [
      {
        src: "https://lpigdsgeqkhycvxsfpxe.supabase.co/storage/v1/object/public/screenshots/b68d7397-7e6c-4935-aacd-23b3026062f9/all-projects/1784620226998-Position-PnL-Curve.png",
        alt: "Fyers positions P&L curve competitor reference",
        ratio: "1600 / 965",
      },
      {
        src: "https://lpigdsgeqkhycvxsfpxe.supabase.co/storage/v1/object/public/screenshots/b68d7397-7e6c-4935-aacd-23b3026062f9/all-projects/1784621999791-Realised-PnL.png",
        alt: "Fyers realised P&L calendar competitor reference",
        ratio: "1600 / 935",
      },
    ],
    href: "/trade-lab/research",
    proof:
      "https://agentux.hirahul.xyz/designer/share?screenshot_id=0ea10f8c-14a1-4e67-9263-3bdf81e58223&by=rahul%40equicomtech.com",
  },
  {
    id: "agentux-catalogue",
    title: "AgentUX",
    project: "AgentUX",
    period: "2026",
    summary:
      "A shared design reference library that designers and AI agents can search, with five capture paths, structured human-reviewed metadata, REST and MCP access, and focused public sharing.",
    role: "UX Design Engineer",
    team: "Built for Rahul's design team at Equicom.",
    platforms: ["Web", "Mobile", "Prototype"],
    sectors: ["Internal Tool"],
    industries: ["Crypto", "Fintech", "AI"],
    skills: ["UX", "UI", "Dev", "Research", "Leadership"],
    ndaStatus: "Public",
    images: [],
    href: "/agentux",
    proof: "https://agentux.hirahul.xyz/designer",
    primary: true,
  },
  {
    /* Dev'ison, and the reason it earns a place next to AgentUX rather than a
       page of its own: the same argument about AI, answered for a third kind of
       user. A researcher picking references, a clinician choosing a diagnosis,
       and here a developer reading an article.

       The pair worth looking at together is 03 and 04. Select one word and the
       menu offers two actions; select a paragraph and it offers eight. Same
       gesture, different affordances, decided by what was selected.

       Captured on hirahul.xyz, so whether this shipped is unconfirmed and
       `engagement` is deliberately absent rather than guessed. */
    id: "devison-ai-reading",
    title: "Dev'ison",
    project: "Dev'ison",
    period: "2024",
    summary:
      "A discovery app for developer papers and news, with AI in the reading surface rather than beside it: select text for context-appropriate actions, look an entity up as sourced cards, or fold a summary in above the article without displacing it.",
    role: "Product designer",
    platforms: ["Web"],
    sectors: ["B2C"],
    industries: ["AI"],
    skills: ["UX", "UI"],
    ndaStatus: "Public",
    /* Takes these screens off /ui, by the `!artifact.href` rule in
       mobile-screens.ts: the canvas carries what has nowhere else to be seen,
       and this now has somewhere. */
    href: "/devison",
    images: [
      {
        src: "/portfolio/Devison/Screens/01-discover.webp",
        alt: "Dev'ison discovery grid of developer papers and news as colour-coded cards, with tabs for For You, News, Papers, Work and Projects",
        ratio: "2268 / 1473",
        label: "Discover",
      },
      {
        src: "/portfolio/Devison/Screens/02-selection-toolbar.webp",
        alt: "Selecting text in an article raises a floating toolbar that leads with Ask AI ahead of the formatting controls",
        ratio: "2316 / 1521",
        label: "Ask AI leads the toolbar",
      },
      {
        src: "/portfolio/Devison/Screens/03-word-actions.webp",
        alt: "Selecting a single word offers just two actions, search for it or translate it",
        ratio: "2316 / 1521",
        label: "One word, two actions",
      },
      {
        src: "/portfolio/Devison/Screens/04-passage-actions.webp",
        alt: "Selecting a whole paragraph offers eight writing actions instead, from improve writing through to change tone",
        ratio: "2316 / 1521",
        label: "One paragraph, eight",
      },
      {
        src: "/portfolio/Devison/Screens/05-translate-languages.webp",
        alt: "The translate submenu opening on Hindi and Telugu before the other languages",
        ratio: "2316 / 1521",
        label: "Translate",
      },
      {
        src: "/portfolio/Devison/Screens/06-entity-lookup.webp",
        alt: "Looking up an entity returns an assembled panel of a live stock card and related cards, each naming its own source",
        ratio: "2316 / 1578",
        label: "Every card cites its source",
      },
      {
        src: "/portfolio/Devison/Screens/07-article-summary.webp",
        alt: "An AI article summary folded in above the headline as a collapsible card, leaving the article intact beneath it",
        ratio: "2316 / 1521",
        label: "Summary, foldable",
      },
    ],
    primary: true,
  },
  {
    id: "deriverse-trading-journal",
    title: "Deriverse Trading Journal",
    project: "Deriverse",
    period: "2024",
    summary:
      "Trading analytics dashboard built for a Superteam bounty, with journal and portfolio-analysis surfaces.",
    role: "Designer and builder",
    platforms: ["Web"],
    sectors: ["B2C"],
    industries: ["Crypto", "Fintech", "Community"],
    skills: ["UX", "UI", "Dev"],
    ndaStatus: "Public",
    images: [
      {
        src: "/images/Deriverse.png",
        alt: "Deriverse trading analytics dashboard",
        ratio: "16 / 10",
      },
    ],
    href: "/deriverse",
    proof: "2nd place Superteam bounty, 200 USDC",
    primary: true,
  },
  {
    /* Krida Points, and the reason it is a separate artifact rather than more
       screens on the product entry: it is a complete social-quest loop with its
       failure and help states, which is rarer than a feature. Retweet, reply and
       Discord verification are each worth ten points, and connecting Discord
       runs modal, loading, done, error and a help state for finding your ID.
       Most portfolios show the happy path only.

       Same no-href reasoning as the product entry. */
    id: "kridafans-krida-points",
    title: "KridaFans Krida Points",
    project: "KridaFans",
    company: "KridaFans",
    period: "2023",
    summary:
      "A social-quest loop earning Krida Points: retweet, reply, or verify your Discord, each worth points toward the leaderboard. Designed with its loading, success, error and help states rather than the happy path alone.",
    engagement: "Freelance",
    role: "Product designer",
    platforms: ["Web", "Mobile"],
    sectors: ["B2C"],
    industries: ["Gaming", "Crypto", "Community"],
    skills: ["UX", "UI"],
    ndaStatus: "Public",
    images: [
      { src: "/portfolio/KridaFans/Desktop/Krida Points/discord-modal.webp", alt: "The Earn Krida Points page listing retweet, reply and Discord verification tasks at ten points each, with a modal open asking for a Discord ID", ratio: "27 / 16", label: "Connect Discord" },
      { src: "/portfolio/KridaFans/Desktop/Krida Points/discord-modal-loading.webp", alt: "The Discord verification modal in its loading state", ratio: "27 / 16", label: "Verifying" },
      { src: "/portfolio/KridaFans/Desktop/Krida Points/discord-done.webp", alt: "The Discord verification modal confirming success", ratio: "27 / 16", label: "Verified" },
      { src: "/portfolio/KridaFans/Desktop/Krida Points/discord-error.webp", alt: "The Discord verification modal in its failure state", ratio: "27 / 16", label: "When it fails" },
      { src: "/portfolio/KridaFans/Desktop/Krida Points/discord-id-help.webp", alt: "A help state explaining how to find your Discord ID, reachable from the verification modal", ratio: "27 / 16", label: "How to find your ID" },
      { src: "/portfolio/KridaFans/Desktop/Krida Points/twitter-modal.webp", alt: "The equivalent modal for earning points through a Twitter action", ratio: "27 / 16", label: "The Twitter task" },
      { src: "/portfolio/KridaFans/Mobile/discord.webp", alt: "Discord verification on mobile", ratio: "9 / 20", label: "Connect Discord, mobile" },
      { src: "/portfolio/KridaFans/Mobile/discord-loading.webp", alt: "Discord verification loading on mobile", ratio: "9 / 20", label: "Verifying, mobile" },
      { src: "/portfolio/KridaFans/Mobile/discord-done.webp", alt: "Discord verification confirmed on mobile", ratio: "9 / 20", label: "Verified, mobile" },
      { src: "/portfolio/KridaFans/Mobile/discord-id-help.webp", alt: "How to find your Discord ID, on mobile", ratio: "9 / 20", label: "How to find your ID, mobile" },
      { src: "/portfolio/KridaFans/Mobile/twitter.webp", alt: "The Twitter points task on mobile", ratio: "9 / 20", label: "The Twitter task, mobile" },
    ],
    primary: true,
  },
  {
    /* The component keys, confirmed by Rahul as components rather than stray
       brand files. A component sheet is design-system evidence: it says the work
       had a grammar, not just screens. Small, and the only artifact tagged
       Design Systems outside Equicom and Synclo QMS. */
    id: "kridafans-components",
    title: "KridaFans Components",
    project: "KridaFans",
    company: "KridaFans",
    period: "2023",
    summary:
      "The KridaFans component set, keyed light and dark.",
    engagement: "Freelance",
    role: "Product designer",
    platforms: ["Web"],
    sectors: ["B2C"],
    industries: ["Gaming", "Crypto"],
    skills: ["UI", "Design Systems"],
    ndaStatus: "Public",
    images: [
      { src: "/portfolio/KridaFans/Components/key-dark.webp", alt: "The KridaFans component key on a dark ground", ratio: "349 / 141", label: "Component key, dark" },
      { src: "/portfolio/KridaFans/Components/key-white.webp", alt: "The KridaFans component key on a light ground", ratio: "349 / 141", label: "Component key, light" },
      { src: "/portfolio/KridaFans/Components/video-thumbnail.webp", alt: "A video thumbnail from the KridaFans component set", ratio: "305 / 180", label: "Video thumbnail" },
    ],
    primary: false,
  },
  {
    /* Deliberately no `href`, even though /kridafans exists.
     *
     * The !artifact.href rule in mobile-screens.ts keeps an artifact off the
     * canvas when it already has a page, so its hero shots do not compete with
     * the case study that owns them. That is the right rule and this is its
     * exception: /kridafans shows the eight task images and two videos, and
     * none of the thirty-three screens below. They have nowhere else to be seen,
     * which is precisely what the canvas is for.
     *
     * If the page ever absorbs them, add the href and they leave /ui by
     * themselves.
     *
     * Alt text is rich where I have read the screen and plain where I have not.
     * A screen reader speaks alt as fact, so a short true line beats a detailed
     * guess. */
    id: "kridafans-fantasy-product",
    title: "KridaFans",
    project: "KridaFans",
    company: "KridaFans",
    period: "2023",
    summary:
      "Football fantasy on web3: pick a squad inside four simultaneous constraints, watch fixtures and gameweeks, climb a league table, and pay per month or per week. NFT players sit in the core team-building loop rather than in a separate marketplace.",
    engagement: "Freelance",
    role: "Product designer",
    platforms: ["Web", "Mobile"],
    sectors: ["B2C"],
    industries: ["Gaming", "Crypto", "Fintech"],
    skills: ["UX", "UI"],
    ndaStatus: "Public",
    images: [
      { src: "/portfolio/KridaFans/Desktop/transfer.webp", alt: "The transfer screen: a full eleven on a perspective pitch with four bench slots, against a panel running credits spent, squad size, positional quotas and transfer cost at once, and a player list showing selection percentage, points and price", ratio: "2268 / 1521", label: "Four constraints, one screen" },
      { src: "/portfolio/KridaFans/Desktop/home-screen.webp", alt: "The KridaFans desktop home screen", ratio: "2268 / 2322", label: "Home" },
      { src: "/portfolio/KridaFans/Desktop/new-home.webp", alt: "A redesigned KridaFans desktop home screen", ratio: "2268 / 1223", label: "Home, redesigned" },
      { src: "/portfolio/KridaFans/Desktop/new-home-1.webp", alt: "The redesigned KridaFans home screen, scrolled", ratio: "2268 / 2586", label: "Home, redesigned, in full" },
      { src: "/portfolio/KridaFans/Desktop/full-page.webp", alt: "The KridaFans desktop home as one full-page capture", ratio: "2268 / 8283", label: "The whole page" },
      { src: "/portfolio/KridaFans/Desktop/desktop-1.webp", alt: "A KridaFans desktop screen", ratio: "2268 / 1710", label: "Desktop" },
      { src: "/portfolio/KridaFans/Desktop/home-screen-events-lineup.webp", alt: "The KridaFans home screen with a match's events and lineup opened", ratio: "2268 / 3174", label: "Events and lineup, opened" },
      { src: "/portfolio/KridaFans/Desktop/home-screen-events-lineup-1.webp", alt: "The KridaFans home screen with events and lineup opened, scrolled", ratio: "2268 / 2834", label: "Events and lineup, further" },
      { src: "/portfolio/KridaFans/Desktop/fixtures.webp", alt: "The KridaFans fixtures list on desktop", ratio: "2268 / 1430", label: "Fixtures" },
      { src: "/portfolio/KridaFans/Desktop/gameweek.webp", alt: "Gameweek selection on desktop", ratio: "2268 / 1430", label: "Gameweek" },
      { src: "/portfolio/KridaFans/Desktop/history.webp", alt: "Gameweek history on desktop", ratio: "2268 / 1430", label: "History" },
      { src: "/portfolio/KridaFans/Desktop/league-standings.webp", alt: "The KridaFans league standings table", ratio: "2268 / 1676", label: "League standings" },
      { src: "/portfolio/KridaFans/Desktop/matchday-upcoming.webp", alt: "Upcoming matchday fixtures on desktop", ratio: "2268 / 1676", label: "Matchday, upcoming" },
      { src: "/portfolio/KridaFans/Desktop/team-page.webp", alt: "A team page on KridaFans desktop", ratio: "2240 / 1358", label: "A team" },
      { src: "/portfolio/KridaFans/Desktop/entry-type-default.webp", alt: "Choosing an entry type on desktop", ratio: "2268 / 1223", label: "Entry type" },
      { src: "/portfolio/KridaFans/Desktop/payment-for-month.webp", alt: "Paying for a month of KridaFans on desktop", ratio: "2268 / 1223", label: "Paying by the month" },
      { src: "/portfolio/KridaFans/Desktop/thankyou-page-free.webp", alt: "The confirmation page after joining on the free plan", ratio: "2880 / 2931", label: "Confirmed, free plan" },
      { src: "/portfolio/KridaFans/Desktop/coming-soon.webp", alt: "A coming soon state on KridaFans desktop", ratio: "2268 / 1314", label: "Coming soon" },
      { src: "/portfolio/KridaFans/Desktop/cookie.webp", alt: "The cookie consent state on KridaFans desktop", ratio: "2268 / 1314", label: "Cookie consent" },
      { src: "/portfolio/KridaFans/Desktop/cross-sport-layout-test.webp", alt: "The match sheet layout tested against cricket, with a squad split into batters, bowlers and all rounders instead of football positions", ratio: "1712 / 1442", label: "Does the layout survive another sport" },
      { src: "/portfolio/KridaFans/Mobile/home-screen.webp", alt: "The KridaFans mobile home screen", ratio: "540 / 1425", label: "Home, mobile" },
      { src: "/portfolio/KridaFans/Mobile/home-full-page.webp", alt: "The KridaFans mobile home as one full-page capture", ratio: "585 / 8024", label: "The whole page, mobile" },
      { src: "/portfolio/KridaFans/Mobile/home-screen-opened.webp", alt: "The KridaFans mobile home with a match opened", ratio: "540 / 2205", label: "A match, opened" },
      { src: "/portfolio/KridaFans/Mobile/home-screen-lineup-opened.webp", alt: "The KridaFans mobile home with a lineup opened", ratio: "540 / 3116", label: "Lineup, opened" },
      { src: "/portfolio/KridaFans/Mobile/fixtures.webp", alt: "Fixtures on KridaFans mobile", ratio: "540 / 1749", label: "Fixtures, mobile" },
      { src: "/portfolio/KridaFans/Mobile/gameweek.webp", alt: "Gameweek selection on KridaFans mobile", ratio: "540 / 1628", label: "Gameweek, mobile" },
      { src: "/portfolio/KridaFans/Mobile/history.webp", alt: "Gameweek history on KridaFans mobile", ratio: "540 / 1448", label: "History, mobile" },
      { src: "/portfolio/KridaFans/Mobile/history-2.webp", alt: "A longer view of gameweek history on KridaFans mobile", ratio: "540 / 2019", label: "History, in full" },
      { src: "/portfolio/KridaFans/Mobile/entry-plans.webp", alt: "Entry plans on KridaFans mobile", ratio: "540 / 1194", label: "Entry plans" },
      { src: "/portfolio/KridaFans/Mobile/payment.webp", alt: "Payment on KridaFans mobile", ratio: "540 / 1776", label: "Payment, mobile" },
      { src: "/portfolio/KridaFans/Mobile/offers.webp", alt: "NFT marketplace offers and listings on KridaFans mobile", ratio: "540 / 4085", label: "Offers and listings" },
      { src: "/portfolio/KridaFans/Mobile/season-announcement.webp", alt: "The nft.krida.fans season announcement in a mobile browser, closing the 2022-23 season and opening 2023-24 with a claim-rewards deadline", ratio: "540 / 1343", label: "Season announcement" },
      { src: "/portfolio/KridaFans/Mobile/season-announcement-cookie-consent.webp", alt: "The same season announcement with the cookie consent sheet raised over it", ratio: "540 / 1314", label: "The same, with consent up" },
    ],
    primary: true,
  },
  {
    id: "defi-triangle",
    title: "DeFi Triangle",
    project: "DeFi Triangle",
    period: "2026",
    summary:
      "A crypto design-system lab exploring foundations, components, patterns, motion, and social trading surfaces.",
    role: "Designer and builder",
    platforms: ["Web", "Prototype"],
    sectors: ["B2C"],
    industries: ["Crypto", "Fintech"],
    skills: ["UX", "UI", "Design Systems", "Dev"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/DeFi Triangle/cids-canvas.webp",
        alt: "DeFi Triangle canvas showing crypto design-system layers",
        ratio: "2880 / 1780",
      },
    ],
    href: "/cids",
    proof: "https://app.defitriangle.xyz/",
    primary: true,
  },
  {
    id: "entytle-b2b-product-design",
    title: "Entytle B2B Product Design",
    project: "Entytle",
    company: "Entytle",
    period: "2022-2024",
    /* Named Installed Base Intelligence until September 2026, which was wrong:
       that is Entytle's core product and Rahul did not work on it. He confirmed
       the three that are his, and the names here now match Entytle's own
       Solution menu rather than the CV's older wording. */
    summary:
      "B2B product design on three of Entytle's four solutions, Quote Agent, Asset Lifecycle Management and Installed Base Health Check, plus the executive dashboard that spans them, for industrial OEM teams.",
    role: "UX Designer",
    platforms: ["Web"],
    sectors: ["B2B"],
    industries: ["OEM"],
    skills: ["UX", "UI", "Research"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/Entytle/Executive Dashboard/Shipped/dashboard-resting.webp",
        alt: "Entytle Insyghts dashboard with sales and pipeline summaries",
        ratio: "16 / 10",
      },
      {
        src: "/portfolio/Entytle/Executive Dashboard/Shipped/dashboard-date-range-open.webp",
        alt: "Entytle interactive dashboard with sales and opportunity analytics",
        ratio: "16 / 10",
      },
      /* The route to that dashboard, not just the dashboard.
       *
       * Six numbered iterations, a hackathon exploration and a components sheet.
       * This is the only artifact on the site that shows the arguing rather than
       * the answer, which is what "product thinking, not visual polish" asks for
       * and what a finished screen cannot demonstrate.
       *
       * "Competitor References" in the same tree is deliberately NOT here. It is
       * screenshots of other vendors' dashboards, collected while designing this
       * one: competitor UI, not Rahul's design, and putting it in the atlas
       * would claim someone else's work. It stays off the site on purpose.
       * (Renamed from "Other References" in September 2026, when the Entytle
       * assets moved under public/portfolio/Entytle/. Since 25 November 2026 it
       * is in the private portfolio-originals bucket, not in public/.) */
      {
        src: "/portfolio/Entytle/Executive Dashboard/Iterations/01-early-direction.webp",
        alt: "An early dashboard direction from the first iteration",
        ratio: "1800 / 1082",
        label: "Iteration 1",
      },
      {
        src: "/portfolio/Entytle/Executive Dashboard/Iterations/02-concept.webp",
        alt: "A dashboard concept from the second iteration",
        ratio: "1468 / 1010",
        label: "Iteration 2",
      },
      {
        src: "/portfolio/Entytle/Executive Dashboard/Iterations/03-executive-view.webp",
        alt: "An executive dashboard direction from the third iteration",
        ratio: "1800 / 1545",
        label: "Iteration 3, executive view",
      },
      {
        src: "/portfolio/Entytle/Executive Dashboard/Hackathon/explorations-1.webp",
        alt: "Dashboard explorations from an internal hackathon",
        ratio: "1800 / 2043",
        label: "Hackathon explorations",
      },
      {
        src: "/portfolio/Entytle/Executive Dashboard/Hackathon/explorations-2.webp",
        alt: "Further dashboard explorations from the same hackathon",
        ratio: "1800 / 1138",
        label: "Hackathon, further",
      },
      {
        src: "/portfolio/Entytle/Executive Dashboard/Hackathon/component-sheet.webp",
        alt: "The component sheet behind the hackathon dashboard explorations",
        ratio: "1800 / 687",
        label: "The components behind them",
      },
    ],
    /* Takes these eight screens off /ui, by the `!artifact.href` rule in
       mobile-screens.ts, and that is the right outcome here: /entytle shows all
       eight with captions plus eleven more, so the canvas gives up nothing that
       is not better served on the page. Added in September 2026 when the study
       came back; the entry had no href for the month it was retired. */
    href: "/entytle",
    primary: true,
  },
  {
    id: "synclo-qms-ipad",
    title: "Synclo QMS",
    project: "Synclo",
    company: "Synclo (ex-Detrix)",
    period: "2020-2022",
    summary:
      "The queue-management surface of Synclo's connected OPD suite, on iPad. A hospital's day reads as one board: who is registered, who is waiting, how long they wait, and where consultation time actually goes. Every panel on it is a widget, and Custom Space is what that buys: a doctor composes their own board from the same set, and adds the things only they need, a reference image, notes, a break timer between consultations.",
    engagement: "Employer",
    role: "Solo Designer",
    platforms: ["iPad/Desktop", "Mobile"],
    sectors: ["B2B2C"],
    industries: ["Healthcare"],
    skills: ["UX", "UI", "Design Systems"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/Synclo/QMS/Screens/01-home.webp",
        alt: "Synclo QMS home on iPad, showing patients registered, patients in the queue and average waiting time above consultation and patient-engagement panels",
        ratio: "2392 / 1712",
        label: "Today's work flow",
      },
      {
        src: "/portfolio/Synclo/QMS/Screens/02-custom-space.webp",
        alt: "Synclo QMS custom space, a doctor-composed board mixing an anatomy reference image, notes and a break timer with the standard consultation widgets",
        ratio: "1994 / 2056",
        label: "Custom Space, composed by the doctor",
      },
      /* Doctor Workspace: the same product in a pocket. Filed under QMS rather
         than as its own artifact because that is what it is, a screen set inside
         it, and `screenPlatform` in mobile-screens.ts sorts each capture into the
         right /ui lens by its own aspect anyway. */
      {
        src: "/portfolio/Synclo/QMS/Doctor Workspace/01-home.webp",
        alt: "A doctor's dashboard showing patient satisfaction, incoming against outgoing referrals, patients split across examination, investigation, treatment and discharge, and a work-scope of wards and ICUs by room",
        ratio: "590 / 1280",
        label: "Doctor Workspace, the day in numbers",
      },
      {
        src: "/portfolio/Synclo/QMS/Doctor Workspace/02-workspace.webp",
        alt: "The workspace tab of the Synclo doctor phone app",
        ratio: "593 / 1283",
        label: "Doctor Workspace",
      },
      {
        src: "/portfolio/Synclo/QMS/Doctor Workspace/03-patient-profile.webp",
        alt: "A patient profile listing provisional and final diagnosis tabs above examination methods and investigations",
        ratio: "593 / 1283",
        label: "Provisional, then final",
      },
      {
        src: "/portfolio/Synclo/QMS/Doctor Workspace/04-examination.webp",
        alt: "An examination in progress, with tabs for inspection, auscultation, palpation and percussion and findings ticked off as a checklist",
        ratio: "593 / 1283",
        label: "Examination as a checklist",
      },
      {
        src: "/portfolio/Synclo/QMS/Doctor Workspace/05-treatment.webp",
        alt: "The treatment view of the Synclo doctor phone app",
        ratio: "593 / 1283",
        label: "Treatment",
      },
      {
        src: "/portfolio/Synclo/QMS/Doctor Workspace/06-referrals.webp",
        alt: "The referrals list in the Synclo doctor phone app",
        ratio: "593 / 1283",
        label: "Referrals",
      },
      {
        src: "/portfolio/Synclo/QMS/Doctor Workspace/07-new-referral.webp",
        alt: "Creating a new referral in the Synclo doctor phone app",
        ratio: "593 / 1283",
        label: "New referral",
      },
      {
        src: "/portfolio/Synclo/QMS/Doctor Workspace/08-chats.webp",
        alt: "The chat list in the Synclo doctor phone app",
        ratio: "593 / 1283",
        label: "Chats",
      },
      {
        src: "/portfolio/Synclo/QMS/Doctor Workspace/09-chat.webp",
        alt: "A conversation in the Synclo doctor phone app",
        ratio: "593 / 1283",
        label: "A conversation",
      },
      {
        src: "/portfolio/Synclo/QMS/Doctor Workspace/10-referrals-incoming.webp",
        alt: "Incoming referrals in the Synclo doctor phone app",
        ratio: "608 / 1296",
        label: "Incoming",
      },
    ],
    primary: true,
  },
  {
    id: "pubkey-discord-verification",
    title: "Pubkey Discord Verification",
    project: "Pubkey",
    company: "Pubkey",
    period: "2024",
    summary:
      "UI revamp for open-source Discord verification on Solana, including auth, community discovery, admin, roles, members, and NFT collection surfaces.",
    role: "UX Design Engineer",
    platforms: ["Web"],
    sectors: ["B2C"],
    industries: ["Crypto", "Community"],
    skills: ["UI", "UX"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/Pubkey/new-ui/login.png",
        alt: "Improved Pubkey Discord login interface",
        ratio: "16 / 10",
      },
      {
        src: "/portfolio/Pubkey/new-ui/dashboard.png",
        alt: "Improved Pubkey dashboard for community managers",
        ratio: "16 / 10",
      },
    ],
    href: "/pubkey",
    primary: true,
  },
  {
    id: "carrot-defi-explainer",
    title: "Carrot DeFi Explainer",
    project: "Carrot DeFi",
    period: "2025",
    summary:
      "An archived bounty submission explaining stablecoin deposits, yield-bearing positions, Solana allocation logic, looping, and liquidation risk.",
    role: "Information designer",
    platforms: ["Web"],
    sectors: ["B2C"],
    industries: ["Crypto", "Fintech"],
    skills: ["UX", "UI", "Research"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/Carrot DeFi/Light Mode/Light _ Carrot DeFi Overview.webp",
        alt: "Carrot DeFi overview explainer",
        ratio: "5760 / 8038",
      },
    ],
    href: "/carrot-defi",
  },
  {
    id: "chessmate-branding",
    title: "Chessmate Branding",
    project: "Chessmate",
    period: "2025",
    summary:
      "A brand identity project for a Solana-based chess playing platform, exploring the mark, poster system, and 3D expression.",
    engagement: "Freelance",
    role: "Brand designer",
    platforms: ["Web"],
    sectors: ["B2C"],
    industries: ["Crypto", "Gaming"],
    skills: ["Brand", "3D", "UI"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/Chessmate/poster.webp",
        alt: "Chessmate brand poster",
        ratio: "2133 / 2987",
      },
      {
        src: "/portfolio/Chessmate/FL.webp",
        alt: "Chessmate final logo lockup",
        ratio: "2667 / 832",
      },
    ],
    href: "/chessmate",
    // A poster and a logo lockup, not screens.
    canvas: false,
  },
  {
    /* A self-directed sprint, designed and recorded in one pass, so the video is
     * the proof rather than a write-up. The dashboard is built on the Indonesian
     * market: rupiah balances and IDX tickers (BBRI, BBCA, TLKM, ANTM), which is
     * worth knowing before reading the numbers on any of these screens.
     *
     * Deliberately no `href`. There is no public route for this work, and the one
     * page that carries these screens is a private client page whose whole access
     * model is that nothing on the site links to it. `proof` points at the
     * recording instead, which is public.
     *
     * Filed under both Fintech and AI because the AI is not a bolt-on here: Jin
     * appears as an insight row, a full assistant tab and a cursor you can put a
     * question to on any chart. */
    id: "ux-sprint-investment-dashboard",
    title: "Investment Dashboard, UX Sprint",
    project: "UX Sprint",
    period: "2025",
    summary:
      "An AI assisted investment dashboard designed from a blank canvas in a recorded sprint: portfolio value, gain and loss and volatility over performance, allocation and risk cards, with an assistant reachable from an insight row, its own tab, and the cursor itself.",
    engagement: "Concept",
    role: "Solo designer",
    platforms: ["Web"],
    sectors: ["B2C"],
    industries: ["Fintech", "AI"],
    skills: ["UX", "UI"],
    ndaStatus: "Public",
    images: [
      {
        src: "/portfolio/UX Sprint/Basic Info.webp",
        alt: "An investment dashboard greeting Michael, with a portfolio overview of total value, gain and loss, 30-day volatility and cash available in rupiah, a Jin Insight row advising a 5 to 10 percent allocation to bonds, and performance, asset allocation and risk exposure cards over a row of actionable next steps",
        ratio: "2268 / 1646",
        label: "The dashboard",
      },
      {
        src: "/portfolio/UX Sprint/Portfolio.webp",
        alt: "The same dashboard with the asset allocation filter open, a multi-select of all, stocks, bonds, mutual funds, cryptocurrencies and US stocks with stocks checked",
        ratio: "2268 / 1646",
        label: "Slicing it by asset class",
      },
      {
        src: "/portfolio/UX Sprint/Insights.webp",
        alt: "A Stock Key Insights panel over the dashboard, with a stock selection score of 97 percent on an arc gauge, a market sentiment reading of 64 percent on a scale from sad to good vibes, and a Jin Insight explanation of how stock rankings are derived, citing 12 or more sources",
        ratio: "2268 / 1646",
        label: "Going deeper on one holding",
      },
      {
        src: "/portfolio/UX Sprint/AI Asistent.webp",
        alt: "The Ask Jin tab, introducing Jin as a personal finance manager over a typed question about which assets could return 12 to 15 percent in two months, three suggested prompts, and a send control with a voice input hint",
        ratio: "2268 / 1644",
        label: "Asking Jin",
      },
      {
        src: "/portfolio/UX Sprint/AI Cursor.webp",
        alt: "The same dashboard with the cursor carrying Jin's avatar over a segment of the allocation donut, and a tooltip reading double click to question Jin",
        ratio: "2268 / 1646",
        label: "Asking it in place, on any chart",
      },
    ],
    proof: "https://www.youtube.com/watch?v=-fTaHwBDixY",
    primary: true,
  },
];

export type WorkAtlasLens = "project" | "platform" | "sector" | "industry" | "skill";

export function getPrimaryWorkArtifacts(): WorkAtlasArtifact[] {
  return workAtlasArtifacts.filter((artifact) => artifact.primary);
}

export function getWorkArtifactsByLens(lens: WorkAtlasLens) {
  const groups = new Map<string, WorkAtlasArtifact[]>();

  for (const artifact of workAtlasArtifacts) {
    const keys =
      lens === "project"
        ? [artifact.project]
        : lens === "platform"
          ? artifact.platforms
          : lens === "sector"
            ? artifact.sectors
            : lens === "industry"
              ? artifact.industries
              : artifact.skills;

    for (const key of keys) {
      const existing = groups.get(key) ?? [];
      existing.push(artifact);
      groups.set(key, existing);
    }
  }

  return Array.from(groups.entries()).map(([label, artifacts]) => ({
    label,
    artifacts,
  }));
}
