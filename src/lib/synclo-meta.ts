/**
 * The Synclo study's identity, apart from its full record in synclo-study.ts.
 * The /case-studies list, /llms.txt and /sitemap.xml read only these fields,
 * and importing the whole study for them copied it, with its scales and
 * skeletons, into each of those bundles. Split out in October 2026, when the
 * Worker went over the free plan's 3 MiB cap.
 */
export const SYNCLO_META = {
  canonicalPath: "/synclo",
  markdownPath: "/synclo.md",
  company: "Detrix, which became Synclo",
  period: "2020–2022",
  summary:
    "Synclo Complete Care was a suite of hospital products, one for each person in a visit: the patient at the helpdesk, the doctor, the nurse at the station and the lab technician. I designed all of it as the only designer, and helped build it.",
} as const;
