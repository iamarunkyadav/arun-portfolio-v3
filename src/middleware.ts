import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/images") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const host = (request.headers.get("host") ?? "").toLowerCase();

  if (pathname === "/") {
    if (host.startsWith("visual.")) {
      return NextResponse.rewrite(new URL("/visual", request.url));
    }
    if (host.startsWith("lab.")) {
      return NextResponse.rewrite(new URL("/lab", request.url));
    }
    if (host.startsWith("product.")) {
      return NextResponse.rewrite(new URL("/product", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
