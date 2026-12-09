"use server";

import { headers } from "next/headers";

import { createClient } from "@/lib/supabase/server";

type MagicLinkResult = { success: true } | { success: false; error: string };

function getSiteUrl(): string | null {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");

  if (configured) return configured;

  return null;
}

async function getRequestOrigin(): Promise<string | null> {
  const headerList = await headers();
  const origin = headerList.get("origin");

  if (origin) return origin.replace(/\/+$/, "");

  const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
  const protocol = headerList.get("x-forwarded-proto") ?? "https";

  if (!host) return null;

  return `${protocol}://${host}`.replace(/\/+$/, "");
}

export async function sendMagicLink(email: string): Promise<MagicLinkResult> {
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return {
      success: false,
      error: "Please enter a valid email address.",
    };
  }

  const siteUrl = (await getRequestOrigin()) ?? getSiteUrl();

  if (!siteUrl) {
    return {
      success: false,
      error: "Authentication configuration is missing.",
    };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithOtp({
    email: normalizedEmail,
    options: {
      shouldCreateUser: true,
      emailRedirectTo: `${siteUrl}/auth/confirm`,
    },
  });

  if (error) {
    console.error("Magic link error:", error.message);

    return {
      success: false,
      error: "Unable to send the sign-in link. Please try again later.",
    };
  }

  return {
    success: true,
  };
}
