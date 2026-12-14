/**
 * The Entytle screens the case study (/entytle) shows, with the alt text and
 * size each one already has in the full collection (src/lib/entytle.ts, behind
 * /entytle/screens). Copied rather than imported, so the case study's page and
 * /entytle.md do not carry the whole collection's data into the Worker; if a
 * frame's alt text changes there, change it here too.
 *
 * Only eight Entytle images are in the Work Atlas, so frames carry their own
 * alt and ratio (case-study.ts resolves the atlas first and falls back to these).
 */

type Frame = { src: string; alt: string; ratio: string };

const E = "/portfolio/Entytle/";

export const QA_BEFORE: Frame = {
  src: `${E}Quote Agent/01-before-email-round-trip.webp`,
  alt: "A slide titled Things Before, showing a customer company and an OEM manufacturer with a quotation request email going one way and a quotation email coming back, labelled 24 to 72 hours",
  ratio: "2880 / 1620",
};

export const QA_NOW: Frame = {
  src: `${E}Quote Agent/02-now-order-agent.webp`,
  alt: "A slide titled Things now, with the same customer and manufacturer but Entytle Order Agent sitting between them producing a quotation file, and a green bar reading Saving plus 12 hours",
  ratio: "2880 / 1620",
};

export const QA_QUEUE: Frame = {
  src: `${E}Quote Agent/03-nav-and-queue.webp`,
  alt: "A slide showing the Insyghts side navigation with Order Agent selected, and a queue of inbound quotation emails listed by sender, source, quote and status, with a tooltip on a failed row reading Can't process the email",
  ratio: "2880 / 1620",
};

export const QA_VERIFY: Frame = {
  src: `${E}Quote Agent/05-verify-workspace.webp`,
  alt: "The Quote Agent workspace: a list of nine records with status pills on the left, the customer's email in the middle, a details panel giving account, location and quote status, and a table of the four line items extracted from the email with price, quantity and amount",
  ratio: "3040 / 1800",
};

export const QA_ADD_ITEM: Frame = {
  src: `${E}Quote Agent/07-add-item.webp`,
  alt: "A slide showing an Add Item modal, searching the catalogue by business unit, product line, item category and item number, with results listed by type, category, number, product line and description",
  ratio: "2880 / 1620",
};

export const QA_SEND: Frame = {
  src: `${E}Quote Agent/08-process-send.webp`,
  alt: "A slide showing the Process modal with a generated Quote.pdf attached, a subject line and a message, and a Send Email action returning the quote to the requester",
  ratio: "2880 / 1620",
};

export const ED_RESTING: Frame = {
  src: `${E}Executive Dashboard/Shipped/dashboard-resting.webp`,
  alt: "The Insyghts dashboard at rest, showing a territory and date filter above Sales Overview cards, an Opportunities Overview with propensity groupings, and opportunity trend and stage distribution charts",
  ratio: "1600 / 1066",
};

export const ED_HIGH_VALUE: Frame = {
  src: `${E}Executive Dashboard/Shipped/opportunities-high-value-selected.webp`,
  alt: "The Opportunities list filtered to 30 of 965 records, with Top 30 high value opportunities selected as a summary radio, faceted filter chips, all 30 rows checked, and a Bulk Send Email action",
  ratio: "1800 / 1125",
};

export const ED_ASSIGN: Frame = {
  src: `${E}Executive Dashboard/Shipped/opportunities-assign-unassigned.webp`,
  alt: "The same Opportunities list switched to the 43 unassigned summary, all 43 rows checked, with an Assign To modal open on a salesperson picker",
  ratio: "1800 / 1125",
};

export const ED_HACKATHON: Frame = {
  src: `${E}Executive Dashboard/Hackathon/explorations-2.webp`,
  alt: "Further dashboard explorations from the same hackathon",
  ratio: "1800 / 1138",
};

export const ED_ITERATION_1: Frame = {
  src: `${E}Executive Dashboard/Iterations/01-early-direction.webp`,
  alt: "An early dashboard direction from the first iteration",
  ratio: "1800 / 1082",
};

export const ED_ITERATION_3: Frame = {
  src: `${E}Executive Dashboard/Iterations/03-executive-view.webp`,
  alt: "An executive dashboard direction from the third iteration",
  ratio: "1800 / 1545",
};

export const ED_ITERATION_7: Frame = {
  src: `${E}Executive Dashboard/Iterations/07-direction.webp`,
  alt: "A dashboard direction from the seventh iteration",
  ratio: "1800 / 1146",
};

export const ED_NEWTON: Frame = {
  src: `${E}Executive Dashboard/newton-ai-panel.webp`,
  alt: "Newton, an AI side panel, presenting a thirty thousand dollar upgrade opportunity as named fields for contact, action required, service contract details and amount, with two follow up actions and a notice that mistakes are possible",
  ratio: "575 / 1280",
};

export const ALM_BEFORE: Frame = {
  src: `${E}Asset Lifecycle Management/before-excel-and-service-manuals.webp`,
  alt: "The workflow before the product: a spreadsheet of service kits by interval, listing part numbers, denominations and quantities for periodical inspection and two levels of overhaul, beside scanned pages of the pump manufacturer's installation and maintenance manual that the intervals were copied from",
  ratio: "2048 / 778",
};

export const ALM_STAGES: Frame = {
  src: `${E}Asset Lifecycle Management/equipment-lifecycle-stages.webp`,
  alt: "The Equipment tab of a customer location in Entytle Insyghts: a Life Cycle Stage donut counting 28 items across Overhaul, Periodic Inspection and Initial Inspection, a stacked bar chart of those stages per equipment model including a Competitor column, and a table of 28 results giving each item its age, the service recommended today, and what that service is worth",
  ratio: "3024 / 1764",
};

export const ALM_FORECAST: Frame = {
  src: `${E}Asset Lifecycle Management/equipment-service-checklist.webp`,
  alt: "One machine open in Entytle Insyghts, N90P SPECPRO serial SA110254-J, with a slider reading Display recommendations for the next from Today to 20 Years, summary cards for equipment age, recommended service today and its value, and a Service tab listing inspection titles with their numbered checks",
  ratio: "2268 / 1323",
};

export const ALM_MYOEM: Frame = {
  src: `${E}Asset Lifecycle Management/competitor-myoem-asset-page.webp`,
  alt: "A competitor product, myOEM, showing its asset page for a compressor: asset image and information, an asset status panel with availability and last connected, an asset score gauge, and a sensors tab charting live package outlet and discharge pressure over a date range",
  ratio: "2520 / 1575",
};

export const HC_BUILDER: Frame = {
  src: `${E}Installed Base Health Check/checklist-builder.webp`,
  alt: "A checklist builder in Entytle Insyghts: a periodic inspection in the left rail broken into sections and numbered questions, and on the right one question being edited with a reference image of the equipment, an answer type dropdown open on Single Select, Multi Select, Yes/No, Yes/No/NA, Text Box, Dropdown and Linear Scale, and Yes and No options",
  ratio: "2268 / 1323",
};

export const HC_SCHEDULE: Frame = {
  src: `${E}Installed Base Health Check/schedule-an-inspection.webp`,
  alt: "The Schedule an Inspection screen, listing a periodic inspection checklist against its business unit, product line and equipment serial number, with actions to edit or delete it and buttons to add another checklist or finish",
  ratio: "2268 / 1323",
};

export const HC_INSPECTOR: Frame = {
  src: `${E}Installed Base Health Check/preview-mobile-inspector.webp`,
  alt: "The checklist preview with a desktop and mobile toggle above it and mobile selected, showing question 1 of 26 on a phone: how is the condition of the conveyor belt, a reference image of the machine, and two options for good condition or needs attention",
  ratio: "2268 / 1418",
};

export const HC_REVIEW: Frame = {
  src: `${E}Installed Base Health Check/inspector-review.webp`,
  alt: "An inspection report in Entytle Insyghts showing date, account, location, who scheduled it and who inspected, an introduction paragraph, and a table of every question with its answer, an attached file, and the inspector's comment",
  ratio: "2268 / 1323",
};

export const IBI_ACCOUNT: Frame = {
  src: `${E}Installed Base Intelligence/01-account-overview.webp`,
  alt: "An account overview in Entytle Insyghts with tabs for overview, equipment, parts, service, service contracts, warranties, contacts, leads, transaction history and audit log, showing account segment and last transaction, cards for locations, five year recurring revenue and open lead value, and revenue and equipment count charts by category and location",
  ratio: "2265 / 1337",
};

export const IBI_CONTACTS: Frame = {
  src: `${E}Installed Base Intelligence/02-contacts-web.webp`,
  alt: "The Contacts module in Entytle Insyghts listing 29,791 records with filter chips for name, status, account name and email, and columns for title, email, phone, locations, associated with, last seen and a verified, bad or unknown status, with a tooltip reading Verified Contact and the date it was last updated",
  ratio: "2268 / 1337",
};

export const IBI_CONTACTS_MOBILE: Frame = {
  src: `${E}Installed Base Intelligence/03-contacts-mobile.webp`,
  alt: "The same contacts on a phone, scoped to one account, with the verified, bad and unknown status as a coloured dot beside each name, and title, email and phone under it",
  ratio: "585 / 1266",
};

export const IBI_PRICING: Frame = {
  src: `${E}Installed Base Intelligence/04-dynamic-pricing-list.webp`,
  alt: "The Dynamic Pricing System list, showing a predicted opportunity increase of 140,395 dollars at plus 25 percent, and a table of parts and equipment giving each one an optimal price against its price book value, demand quantity, location, and a Set Price action",
  ratio: "2280 / 1350",
};

export const IBI_DOWNLOADS: Frame = {
  src: `${E}Installed Base Intelligence/Download Visibility/05-activity-log-tooltip.webp`,
  alt: "The Activity Log panel with downloads and ingestion tabs, listing four jobs as completed, in progress at 98 percent with a note about compressing into a zip, failed with an invitation to retry, and queued with an explanation that it will start when resources free up, plus a tooltip explaining the log covers the past 24 hours",
  ratio: "2268 / 1418",
};

export const IBI_EMAIL: Frame = {
  src: `${E}Installed Base Intelligence/Automated Email/01-select-contacts.webp`,
  alt: "A location selected on the Installed Base map, with a side panel giving its type, segment and an activity index reading needs attention at 20 percent, then its top contacts each with a call and a send email action and a checkbox, above a proceed to email button",
  ratio: "2268 / 1332",
};
