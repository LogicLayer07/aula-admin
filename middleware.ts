import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // This is a simple middleware example
  // For more advanced auth checking, you might want to verify the Supabase session here

  const { pathname } = request.nextUrl;

  // List of public paths that don't require authentication
  const publicPaths = ["/auth/login", "/auth/signup"];

  // Allow public paths
  if (publicPaths.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // For now, let the client-side handle auth redirects
  // In production, you might want to check the session cookie here
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
