import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Routes that require authentication
const PROTECTED_ROUTES = ["/buyer", "/supplier", "/admin"];
const AUTH_ROUTES = ["/login", "/register", "/forgot-password"];

// Role-based route access
const ROLE_ROUTES: Record<string, string[]> = {
  "/buyer": ["buyer", "admin"],
  "/supplier": ["supplier", "admin"],
  "/admin": ["admin"],
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token")?.value;

  // Check if route needs auth
  const isProtected = PROTECTED_ROUTES.some((r) => pathname.startsWith(r));
  const isAuthRoute = AUTH_ROUTES.some((r) => pathname.startsWith(r));

  if (isProtected && !token) {
    // Not logged in → redirect to login with return URL
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthRoute && token) {
    // Already logged in → redirect to home
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Role-based access: decode JWT payload (base64) to check role
  if (isProtected && token) {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      const userRole = payload.role;

      for (const [route, allowedRoles] of Object.entries(ROLE_ROUTES)) {
        if (pathname.startsWith(route) && !allowedRoles.includes(userRole)) {
          // Wrong role → redirect to their dashboard
          const dashPath = userRole === "admin" ? "/admin" : userRole === "supplier" ? "/supplier" : "/buyer";
          return NextResponse.redirect(new URL(dashPath, request.url));
        }
      }
    } catch {
      // Invalid token → clear and redirect to login
      const res = NextResponse.redirect(new URL("/login", request.url));
      res.cookies.set("token", "", { maxAge: 0 });
      return res;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/buyer/:path*",
    "/supplier/:path*",
    "/admin/:path*",
    "/login",
    "/register",
    "/forgot-password",
  ],
};
