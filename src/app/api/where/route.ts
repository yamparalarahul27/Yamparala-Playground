import { NextResponse, type NextRequest } from "next/server";

/**
 * GET /api/where  ->  { postalCode, city, country }
 *
 * Where the visitor is, roughly, for the postcard on /interactive, whose PIN
 * boxes show the visitor's postal code. On the portfolio this came from
 * Cloudflare's lookup; here it is Vercel's, which it sends with each request
 * as the x-vercel-ip-* headers. Nothing is stored or logged; the answer goes
 * back to the visitor's own browser only, which keeps it for the session.
 *
 * Any field Vercel does not know is null, and so is every field under
 * `next dev`, where there is no lookup: the boxes then stay empty.
 */

export const dynamic = "force-dynamic";

const clean = (value: string | null, max: number) => {
  if (!value) return null;
  let text = value;
  try {
    text = decodeURIComponent(value);
  } catch {
    // Not encoded: use it as it came.
  }
  text = text.trim();
  return text ? text.slice(0, max) : null;
};

export function GET(request: NextRequest) {
  const header = (name: string) => request.headers.get(name);
  return NextResponse.json(
    {
      postalCode: clean(header("x-vercel-ip-postal-code"), 10),
      city: clean(header("x-vercel-ip-city"), 40),
      country: clean(header("x-vercel-ip-country"), 2),
    },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
