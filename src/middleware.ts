import { NextResponse, type NextRequest } from "next/server";
import { canAccessRoute, getDefaultRouteForRole } from "@/core/auth/rbac";

const PROTECTED_PREFIXES = [
  "/inbox",
  "/channels",
  "/catalog",
  "/knowledge-base",
  "/ai-settings",
  "/team",
  "/billing",
  "/super-admin",
];

const AUTH_ROUTES = ["/login", "/register"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const sessionCookie =
    request.cookies.get("better-auth.session_token")?.value ||
    request.cookies.get("__Secure-better-auth.session_token")?.value;
  const demoRole = request.cookies.get("omniai_demo_role")?.value;

  const isAuthenticated = Boolean(sessionCookie || demoRole);
  const isProtected = PROTECTED_PREFIXES.some((prefix) => pathname.startsWith(prefix));
  const isAuthPage = AUTH_ROUTES.some((route) => pathname.startsWith(route));

  if (isProtected && !isAuthenticated) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isProtected && demoRole && !canAccessRoute(pathname, demoRole)) {
    return NextResponse.redirect(new URL(getDefaultRouteForRole(demoRole), request.url));
  }

  if (isAuthPage && isAuthenticated) {
    return NextResponse.redirect(new URL(getDefaultRouteForRole(demoRole), request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/inbox/:path*",
    "/channels/:path*",
    "/catalog/:path*",
    "/knowledge-base/:path*",
    "/ai-settings/:path*",
    "/team/:path*",
    "/billing/:path*",
    "/super-admin/:path*",
    "/login",
    "/register",
  ],
};
