import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/lib/auth";

const adminRoutes = ["/admin"];

export default auth(async function middleware(req: NextRequest) {
  const isAuthed = !!req.auth?.user;
  const isAdmin = req.auth?.user?.role === "ADMIN";

  if (!isAuthed && req.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }

  if (adminRoutes.some((route) => req.nextUrl.pathname.startsWith(route)) && !isAdmin) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*"]
};
