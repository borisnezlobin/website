import { NextRequest, NextResponse } from "next/server";
import { PHOTO_HOST } from "./app/lib/photo-host";

const PRIMARY_HOST = "www.borisnezlobin.com";
const PRIMARY_HOSTS = new Set(["borisnezlobin.com", PRIMARY_HOST]);

// Single-segment paths the photo host serves itself without treating them as series slugs.
const PHOTO_HOST_PASSTHROUGH = new Set(["admin", "p", "photography"]);

// Pages that live on the main site. The photo host redirects them there so each
// page has one address; any other single-segment path is treated as a series slug.
const MAIN_SITE_PAGES = new Set([
  "blog", "contact", "feed.xml", "fonts", "idolic", "idolic-sans", "inca", "notes",
  "projects", "resume", "vernal", "wrisk", "writing",
]);

function isAssetPath(slug: string): boolean {
  return slug.includes(".");
}

function photoHostRewritePath(pathname: string): string | null {
  if (pathname === "/") return "/photography";

  const segments = pathname.split("/").filter(Boolean);
  const [first, second] = segments;
  if (segments.length === 2 && first === "p" && !isAssetPath(second)) return `/photography/p/${second}`;
  if (segments.length === 1 && !isAssetPath(first) && !PHOTO_HOST_PASSTHROUGH.has(first)) return `/photography/series/${first}`;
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

function redirectToHost(host: string, pathname: string, search: string) {
  return NextResponse.redirect(new URL(`https://${host}${pathname}${search}`), 308);
}

function isMainSitePage(pathname: string): boolean {
  return MAIN_SITE_PAGES.has(pathname.split("/")[1]);
}

function routePhotoHost(url: NextRequest["nextUrl"]) {
  if (isMainSitePage(url.pathname)) return redirectToHost(PRIMARY_HOST, url.pathname, url.search);

  const rewritePath = photoHostRewritePath(url.pathname);
  if (!rewritePath) return NextResponse.next();

  const rewritten = url.clone();
  rewritten.pathname = rewritePath;
  return NextResponse.rewrite(rewritten);
}

function routePrimaryHost(url: NextRequest["nextUrl"]) {
  const photoHostPath = photoHostPathFor(url.pathname);
  if (!photoHostPath) return NextResponse.next();
  return redirectToHost(PHOTO_HOST, photoHostPath, url.search);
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
