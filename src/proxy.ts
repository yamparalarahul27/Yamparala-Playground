import { NextResponse, type NextRequest } from "next/server";

/**
 * Sends every path that is not a page of the Playground to the portfolio.
 *
 * The pieces here came out of the portfolio (hirahul.xyz) with their links as
 * they were: the previous homepage and the interactive version link to /cv,
 * /agentux, /trade-lab and the rest. Those pages live on the portfolio, so a
 * path this site does not have goes there, with its query string. Static
 * files, /_next and /api never reach this function (see `config`).
 *
 * Add a page's path to PAGES when you add a page, or it will redirect away.
 */
const PAGES = new Set(["/", "/telecom-ai", "/design-studies", "/synclo-patient", "/synclo-qms", "/synclo-doctor", "/synclo-checkin", "/synclo-checkin/tablet", "/realms", "/netflix", "/apple-fitness", "/uber", "/embark", "/cryptopool", "/cryptopool/mobile", "/viggify", "/inveso", "/pubkey", "/finfold", "/freightquote", "/teampuzzle", "/daxp", "/blossom", "/mello", "/gallery-wall", "/previous-homepage", "/interactive"]);

const PORTFOLIO = "https://www.hirahul.xyz";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (PAGES.has(pathname)) return NextResponse.next();
  return NextResponse.redirect(`${PORTFOLIO}${pathname}${search}`, 307);
}

export const config = {
  // Everything but Next's own files, the API and any path with a file
  // extension (the files in public/).
  matcher: ["/((?!_next/|api/|.*\\.[A-Za-z0-9]+$).*)"],
};
