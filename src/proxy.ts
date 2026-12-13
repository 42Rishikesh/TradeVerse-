import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

// Routes that require authentication
const PROTECTED_ROUTES = ["/buyer", "/supplier", "/admin"];
const AUTH_ROUTES = ["/login", "/register", "/forgot-password"];

// Role-based route access
const ROLE_ROUTES: Record<string, string[]> = {
  "/buyer": ["buyer", "both", "admin"],
  "/supplier": ["supplier", "both", "admin"],
  "/admin": ["admin"],
};

function getJwtSecret() {
  return new TextEncoder().encode(
    process.env.JWT_SECRET || "tradeverse-dev-secret-key-change-in-production"
  );
}

async function verifyRequestToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    return payload as { userId?: string; email?: string; role?: string };
  } catch {
    return null;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token")?.value;

  const isProtected = PROTECTED_ROUTES.some((r) => pathname.startsWith(r));
  const isAuthRoute = AUTH_ROUTES.some((r) => pathname.startsWith(r));

  const verified = token ? await verifyRequestToken(token) : null;

  if (isProtected && !verified) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    const res = NextResponse.redirect(loginUrl);
    if (token) res.cookies.delete("token");
    return res;
  }

  if (isAuthRoute) {
    if (verified) {
      const role = verified.role;
      const dashPath = role === "admin" ? "/admin" : role === "supplier" ? "/supplier" : "/buyer";
      return NextResponse.redirect(new URL(dashPath, request.url));
    }
    if (token) {
      // Clear stale/invalid JWT cookie so user can sign in cleanly
      const res = NextResponse.next();
      res.cookies.delete("token");
      return res;
    }
  }

  if (isProtected && verified) {
    const userRole = verified.role || "";
    for (const [route, allowedRoles] of Object.entries(ROLE_ROUTES)) {
      if (pathname.startsWith(route) && !allowedRoles.includes(userRole)) {
        const dashPath = userRole === "admin" ? "/admin" : userRole === "supplier" ? "/supplier" : "/buyer";
        return NextResponse.redirect(new URL(dashPath, request.url));
      }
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
