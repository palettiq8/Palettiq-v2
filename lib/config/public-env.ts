export class EnvironmentConfigError extends Error {
  readonly variableName: string;

  constructor(variableName: string, message: string) {
    super(message);
    this.name = "EnvironmentConfigError";
    this.variableName = variableName;
  }
}

function missingVariable(variableName: string): EnvironmentConfigError {
  return new EnvironmentConfigError(
    variableName,
    `Missing required environment variable: ${variableName}.`,
  );
}

function invalidVariable(
  variableName: string,
  detail: string,
): EnvironmentConfigError {
  return new EnvironmentConfigError(
    variableName,
    `Invalid environment variable: ${variableName}. ${detail}`,
  );
}

function readRequiredString(
  raw: string | undefined,
  variableName: string,
): string {
  const value = raw?.trim();

  if (!value) throw missingVariable(variableName);

  if (/\s/.test(value)) {
    throw invalidVariable(variableName, "Whitespace is not allowed.");
  }

  return value;
}

function parseHttpUrl(raw: string | undefined, variableName: string): URL {
  const value = readRequiredString(raw, variableName);

  let url: URL;

  try {
    url = new URL(value);
  } catch {
    throw invalidVariable(
      variableName,
      "Expected an absolute HTTP or HTTPS URL.",
    );
  }

  if (url.username || url.password) {
    throw invalidVariable(variableName, "Credentials are not allowed.");
  }

  if (url.search || url.hash) {
    throw invalidVariable(
      variableName,
      "Query strings and fragments are not allowed.",
    );
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw invalidVariable(
      variableName,
      "Only HTTP and HTTPS protocols are allowed.",
    );
  }

  if (
    process.env.NODE_ENV === "production" &&
    url.protocol !== "https:" &&
    !isLoopbackHostname(url.hostname)
  ) {
    throw invalidVariable(variableName, "HTTPS is required in production.");
  }

  return url;
}

function isLoopbackHostname(hostname: string): boolean {
  const normalized = hostname.toLowerCase();

  return (
    normalized === "localhost" ||
    normalized === "127.0.0.1" ||
    normalized === "[::1]" ||
    normalized === "::1"
  );
}

export interface PublicSupabaseConfig {
  url: string;
  publishableKey: string;
}

export function validateSupabaseUrl(raw: string | undefined): string {
  const url = parseHttpUrl(raw, "NEXT_PUBLIC_SUPABASE_URL");
  const value = url.toString();

  return value.replace(/\/+$/, "");
}

export function validateSupabasePublishableKey(
  raw: string | undefined,
): string {
  return readRequiredString(raw, "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY");
}

export function validateCanonicalSiteUrl(raw: string | undefined): URL {
  const url = parseHttpUrl(raw, "NEXT_PUBLIC_SITE_URL");

  if (url.pathname !== "/" && url.pathname !== "") {
    throw invalidVariable("NEXT_PUBLIC_SITE_URL", "A root URL is required.");
  }

  return new URL(url.origin);
}

export function getConfiguredCanonicalSiteOrigin(): URL | null {
  try {
    return validateCanonicalSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  } catch {
    return null;
  }
}

export function getPublicSupabaseConfig(): PublicSupabaseConfig {
  const url = validateSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const publishableKey = validateSupabasePublishableKey(
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );

  return { url, publishableKey };
}
