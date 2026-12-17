import { NextResponse, type NextRequest } from "next/server";

import {
  getPaletteLandingByPath,
  isPaletteLandingCategoryPath,
} from "@/lib/palette-landings";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    isPaletteLandingCategoryPath(pathname) &&
    !getPaletteLandingByPath(pathname)
  ) {
    return new NextResponse("Not Found", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
