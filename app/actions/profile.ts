"use server";

import { createClient } from "@/lib/supabase/server";
import {
  parseProfileUpdateInput,
  type ProfileUpdateData,
} from "@/lib/utils/account-validation";

type UpdateProfileResult =
  | { success: true; profile: ProfileUpdateData }
  | { success: false; error: string };

export async function updateProfileAction(
  input: unknown,
): Promise<UpdateProfileResult> {
  const parsed = parseProfileUpdateInput(input);

  if (!parsed.success) {
    return { success: false, error: parsed.error };
  }

  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      success: false,
      error: "You must be logged in to update your profile.",
    };
  }

  const { data, error } = await supabase
    .from("profiles")
    .update(parsed.data)
    .eq("id", user.id)
    .select("display_name, username, bio, website")
    .maybeSingle();

  if (error || !data) {
    console.error("Profile update failed.");

    return {
      success: false,
      error: "Unable to update your profile. Please try again.",
    };
  }

  return {
    success: true,
    profile: data,
  };
}
