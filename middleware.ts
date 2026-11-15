import { NextRequest, NextResponse } from "next/server";
import { PHOTO_HOST } from "./app/lib/photo-host";

const PRIMARY_HOSTS = new Set(["borisnezlobin.com", "www.borisnezlobin.com"]);

// Single-segment paths on the photo host that must NOT be treated as series
// slugs. Anything containing a dot is also passed through (font files, etc.).
// "p" is reserved so /p/{slug} resolves to the photo lightbox route.
const RESERVED_PATHS = new Set([
  "admin", "api", "_next", "blog", "writing", "notes", "projects", "contact",
  "photography", "p", "feed.xml", "sitemap.xml", "favicon.ico", "robots.txt",
]);

function isAssetPath(slug: string): boolean {
  return slug.includes(".");
}

// Multi-segment and reserved paths return null and resolve normally (or 404).
function photoHostRewritePath(pathname: string): string | null {
  if (pathname === "/") return "/photography";

  const segments = pathname.split("/").filter(Boolean);
  const [first, second] = segments;
  if (segments.length === 2 && first === "p" && !isAssetPath(second)) return `/photography/p/${second}`;
  if (segments.length === 1 && !isAssetPath(first) && !RESERVED_PATHS.has(first)) return `/photography/series/${first}`;
  return null;
}

function firstSegmentAfter(pathname: string, prefix: string): string | null {
  if (!pathname.startsWith(prefix)) return null;
  return pathname.slice(prefix.length).split("/")[0] || null;
}

function photoHostPathFor(pathname: string): string | null {
  const photoSlug = firstSegmentAfter(pathname, "/photography/p/");
  if (photoSlug) return `/p/${photoSlug}`;

  const seriesSlug = firstSegmentAfter(pathname, "/photography/series/");
  if (seriesSlug) return `/${seriesSlug}`;

  if (pathname.startsWith("/photography")) return pathname.replace(/^\/photography/, "") || "/";
  return null;
}

function routePhotoHost(url: NextRequest["nextUrl"]) {
  const rewritePath = photoHostRewritePath(url.pathname);
  if (!rewritePath) return NextResponse.next();

  const rewritten = url.clone();
  rewritten.pathname = rewritePath;
  return NextResponse.rewrite(rewritten);
}

function routePrimaryHost(url: NextRequest["nextUrl"]) {
  const photoHostPath = photoHostPathFor(url.pathname);
  if (!photoHostPath) return NextResponse.next();
  return NextResponse.redirect(new URL(`https://${PHOTO_HOST}${photoHostPath}${url.search}`), 308);
}

export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").toLowerCase().split(":")[0];

  if (host === PHOTO_HOST) return routePhotoHost(request.nextUrl);
  if (PRIMARY_HOSTS.has(host)) return routePrimaryHost(request.nextUrl);
  return NextResponse.next();
}

export const config = {
  // Exclude /api so the framework's default 10MB body limit doesn't apply to
  // upload endpoints (the middleware doesn't need to touch API routes anyway).
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"],
};
