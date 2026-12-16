import { getConfiguredCanonicalSiteOrigin } from "@/lib/config/public-env";

export function getCanonicalSiteOrigin(): URL | null {
  return getConfiguredCanonicalSiteOrigin();
}

export function getCanonicalAuthUrl(pathname: string): URL | null {
  const origin = getCanonicalSiteOrigin();

  if (!origin) return null;

  if (
    !pathname.startsWith("/") ||
    pathname.startsWith("//") ||
    pathname.includes("\\")
  ) {
    return null;
  }

  const url = new URL(pathname, origin);

  return url.origin === origin.origin ? url : null;
}

export function getAuthConfirmationUrl(): URL | null {
  return getCanonicalAuthUrl("/auth/confirm");
}
