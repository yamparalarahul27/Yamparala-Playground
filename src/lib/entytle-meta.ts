/**
 * The Entytle study's identity, apart from its full record in entytle-study.ts,
 * for the readers that need only these fields: /case-studies, /llms.txt and
 * /sitemap.xml (the same split as synclo-meta.ts, for the same Worker-size
 * reason).
 */
export const ENTYTLE_META = {
  canonicalPath: "/entytle",
  markdownPath: "/entytle.md",
  company: "Entytle",
  period: "2022–2024",
  summary:
    "Entytle helps industrial OEMs earn from the machines they have already sold: where each one is, when it needs service, and what that service is worth. I was its only designer for two years, across four products and the dashboard over them.",
} as const;
