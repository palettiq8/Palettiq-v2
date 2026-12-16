import { getConfiguredCanonicalSiteOrigin } from "@/lib/config/public-env";

const LOCAL_HTTP_HOSTNAMES = new Set(["localhost", "127.0.0.1", "[::1]"]);

export function getSupabaseCookieOptions(): { secure: boolean } {
  const url = getConfiguredCanonicalSiteOrigin();

  if (!url) return { secure: true };
  if (url.protocol === "https:") return { secure: true };

  if (
    url.protocol === "http:" &&
    LOCAL_HTTP_HOSTNAMES.has(url.hostname.toLowerCase())
  ) {
    return { secure: false };
  }

  return { secure: true };
}
