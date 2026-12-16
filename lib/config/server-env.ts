import "server-only";

import {
  EnvironmentConfigError,
  validateSupabaseUrl,
} from "@/lib/config/public-env";

export interface SupabaseAdminConfig {
  supabaseUrl: string;
  secretKey: string;
}

export function getSupabaseAdminConfig(): SupabaseAdminConfig {
  const supabaseUrl = validateSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const secretKey = process.env.SUPABASE_SECRET_KEY?.trim();

  if (!secretKey) {
    throw new EnvironmentConfigError(
      "SUPABASE_SECRET_KEY",
      "Missing required environment variable: SUPABASE_SECRET_KEY.",
    );
  }

  if (/\s/.test(secretKey)) {
    throw new EnvironmentConfigError(
      "SUPABASE_SECRET_KEY",
      "Invalid environment variable: SUPABASE_SECRET_KEY.",
    );
  }

  return { supabaseUrl, secretKey };
}
