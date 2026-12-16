import { type EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";

import {
  getCanonicalAuthUrl,
  getCanonicalSiteOrigin,
} from "@/lib/auth/redirects";
import { createClient } from "@/lib/supabase/server";

const ALLOWED_OTP_TYPES: readonly EmailOtpType[] = [
  "email",
  "magiclink",
  "signup",
  "recovery",
  "invite",
  "email_change",
];

function isEmailOtpType(value: string | null): value is EmailOtpType {
  return value !== null && ALLOWED_OTP_TYPES.includes(value as EmailOtpType);
}

const AUTH_RESPONSE_CACHE_HEADERS = {
  "Cache-Control": "private, no-cache, no-store, must-revalidate, max-age=0",
  Expires: "0",
  Pragma: "no-cache",
} as const;

function redirectWithAuthHeaders(url: URL) {
  const response = NextResponse.redirect(url);

  Object.entries(AUTH_RESPONSE_CACHE_HEADERS).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  return response;
}

export async function GET(request: NextRequest) {
  const canonicalOrigin = getCanonicalSiteOrigin();

  if (!canonicalOrigin) {
    console.error("Authentication configuration is missing or invalid.");

    return new NextResponse("Authentication configuration is missing.", {
      status: 500,
    });
  }

  const { searchParams } = new URL(request.url);

  const tokenHash = searchParams.get("token_hash");
  const code = searchParams.get("code");
  const typeParam = searchParams.get("type");

  const errorUrl = getCanonicalAuthUrl("/?authError=verification_failed");

  if (!errorUrl) {
    console.error("Authentication configuration is missing or invalid.");

    return new NextResponse("Authentication configuration is missing.", {
      status: 500,
    });
  }

  const supabase = await createClient();

  // Preferred flow: token hash works across devices/browsers (the magic link can
  // be opened on a different device from the one that requested it).
  if (tokenHash) {
    const type: EmailOtpType = isEmailOtpType(typeParam) ? typeParam : "email";

    const { error } = await supabase.auth.verifyOtp({
      type,
      token_hash: tokenHash,
    });

    if (!error) {
      return redirectWithAuthHeaders(new URL("/", canonicalOrigin));
    }

    console.error("Auth confirmation (token) error:", error.message);

    return redirectWithAuthHeaders(errorUrl);
  }

  // Fallback flow: PKCE code exchange (same-browser only).
  if (code) {
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && data.session) {
      return redirectWithAuthHeaders(new URL("/", canonicalOrigin));
    }

    console.error(
      "Auth confirmation (code) error:",
      error?.message ?? "no session returned",
    );
  }

  return redirectWithAuthHeaders(errorUrl);
}
