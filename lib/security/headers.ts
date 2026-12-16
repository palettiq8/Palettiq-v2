export interface SecurityHeader {
  key: string;
  value: string;
}

export function getSupabaseOrigin(rawUrl: string | undefined): string | null {
  const configured = rawUrl?.trim();

  if (!configured) return null;

  let url: URL;

  try {
    url = new URL(configured);
  } catch {
    return null;
  }

  if (url.username || url.password) return null;
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;

  return url.origin;
}

export function buildCspReportOnly(supabaseOrigin: string | null): string {
  const directives = [
    "default-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "script-src 'self'",
    "style-src 'self'",
    "font-src 'self'",
    "img-src 'self' blob: data:",
    `connect-src 'self'${supabaseOrigin ? ` ${supabaseOrigin}` : ""}`,
  ];

  return directives.join("; ");
}

export function shouldEmitHsts(
  vercelEnv: string | undefined,
  siteUrl: string | undefined,
): boolean {
  if (vercelEnv !== "production") return false;

  const configured = siteUrl?.trim();

  if (!configured) return false;

  try {
    const url = new URL(configured);

    if (url.username || url.password) return false;

    return url.protocol === "https:";
  } catch {
    return false;
  }
}

export function buildSecurityHeaders(input: {
  supabaseUrl?: string;
  siteUrl?: string;
  vercelEnv?: string;
}): SecurityHeader[] {
  const headers: SecurityHeader[] = [
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "X-Frame-Options", value: "DENY" },
    {
      key: "Permissions-Policy",
      value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
    },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
    {
      key: "Content-Security-Policy-Report-Only",
      value: buildCspReportOnly(getSupabaseOrigin(input.supabaseUrl)),
    },
  ];

  if (shouldEmitHsts(input.vercelEnv, input.siteUrl)) {
    headers.push({
      key: "Strict-Transport-Security",
      value: "max-age=31536000",
    });
  }

  return headers;
}
