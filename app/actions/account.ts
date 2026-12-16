"use server";

import { createClient as createSupabaseAdminClient } from "@supabase/supabase-js";

import {
  EnvironmentConfigError,
} from "@/lib/config/public-env";
import { getSupabaseAdminConfig } from "@/lib/config/server-env";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/lib/database.types";

type DeleteAccountResult =
  | { success: true }
  | { success: false; error: string };

export async function deleteAccount(): Promise<DeleteAccountResult> {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      success: false,
      error: "You must be signed in to delete your account.",
    };
  }

  let adminConfig: { supabaseUrl: string; secretKey: string };

  try {
    adminConfig = getSupabaseAdminConfig();
  } catch (error) {
    console.error(
      "Account deletion configuration is unavailable:",
      error instanceof EnvironmentConfigError
        ? error.message
        : "Invalid Supabase admin configuration.",
    );

    return {
      success: false,
      error: "Account deletion is not configured. Please contact support.",
    };
  }

  const admin = createSupabaseAdminClient<Database>(
    adminConfig.supabaseUrl,
    adminConfig.secretKey,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    },
  );

  const { error: deleteError } = await admin.auth.admin.deleteUser(user.id);

  if (deleteError) {
    console.error("Delete account error:", deleteError.message);

    return {
      success: false,
      error: "Unable to delete your account. Please try again later.",
    };
  }

  try {
    await supabase.auth.signOut();
  } catch {
    // The user no longer exists; clearing the cookie is best-effort.
  }

  return { success: true };
}
