export const NDA_COOKIE_NAME = "rahul_nda_access";
export const NDA_ACCESS_PAYLOAD = "nda-access-v1";
export const NDA_COOKIE_MAX_AGE = 60 * 60 * 8;

// AgentUX (/agentux) is deliberately NOT listed:
// it went public with a guest mode in July 2026 and is no longer Equicom-bound.
// Neither is /layers (with its images in /portfolio/Layers): its screens are
// AgentUX and Trade Lab, not Equicom, so it came out from behind the gate on
// 20 October 2026 (Rahul's call). The gate had also broken its images, since
// next/image fetches a picture for itself without the visitor's cookie.
// the old exchange pages was retired in August 2026, and header-explode.html moved to /md's
// Experiments tab ungated by an explicit call, so neither is listed either.
const protectedPrefixes = [
  "/equicom",
  "/when-not-to-code-your-design",
  // The three gated notes (/notes/ai-engineering, /notes/leading-team and
  // /notes/career-notes) were listed here until notes came off the site in
  // October 2026. /notes now redirects home before this gate is reached. If
  // notes return, restore them from docs/archive/notes.md.
  "/htmls/header-state4-trading-1512-light.html",
  "/htmls/interactive-prose-hero.html",
  "/portfolio/Equicom",
] as const;

const publicPrefixes = [
  "/nda",
  "/api/nda-auth",
  "/_next",
] as const;

const publicExact = new Set([
  "/favicon.ico",
  "/icon.png",
  "/apple-icon.png",
  "/robots.txt",
  "/sitemap.xml",
]);

export function normalizePathname(pathname: string): string {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return pathname;
  }
}

export function isNdaProtectedPath(pathname: string): boolean {
  const path = normalizePathname(pathname);
  return protectedPrefixes.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

export function isNdaPublicPath(pathname: string): boolean {
  const path = normalizePathname(pathname);
  return publicExact.has(path) || publicPrefixes.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

export function getNdaPassword(): string | undefined {
  return process.env.NDA_GATE_PASSWORD?.trim() || process.env.NDA_ACCESS_PASSWORD?.trim() || undefined;
}

export function getNdaSigningSecret(): string | undefined {
  return process.env.NDA_GATE_SECRET?.trim() || getNdaPassword();
}
