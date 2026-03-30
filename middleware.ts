import { NextRequest, NextResponse } from "next/server";

/**
 * Middleware: Domain Resolver
 *
 * 1. Reads hostname → looks up Domain table via API route (edge-compatible)
 * 2. Extracts branch+country from URL path (/psikolog/tr/...)
 * 3. Injects tenant context into request headers
 * 4. Falls through if no tenant found (pages handle their own 404)
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip middleware for static files, API routes, admin, _next
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/favicon") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const requestHeaders = new Headers(request.headers);

  // ─── Extract branch + country from URL path ────────
  // Pattern: /psikolog/tr/...
  const pathSegments = pathname.split("/").filter(Boolean);

  if (pathSegments.length >= 2) {
    const [branchSlug, countryCode] = pathSegments;

    // Valid branch slugs
    const validBranches = ["psikolog", "dis-hekimi", "kadin-dogum"];
    const validCountries = ["tr", "me"];

    if (
      validBranches.includes(branchSlug) &&
      validCountries.includes(countryCode)
    ) {
      requestHeaders.set("x-tenant-branch-slug", branchSlug);
      requestHeaders.set("x-tenant-country-code", countryCode);
      requestHeaders.set("x-url-branch", branchSlug);
      requestHeaders.set("x-url-country", countryCode);
    }
  }

  // ─── Domain-based tenant resolution ─────────────────
  const hostname = request.headers.get("host") || "localhost:3000";
  requestHeaders.set("x-hostname", hostname);

  // For edge runtime we set basic info; full tenant data is loaded
  // in server components via DB query
  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
