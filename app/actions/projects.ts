"use server";

import { createClient } from "@/lib/supabase/server";
import {
  parseCreateProjectInput,
  parseUpdateProjectInput,
} from "@/lib/utils/account-validation";

type ProjectActionResult = { success: true } | { success: false; error: string };

export async function createProjectAction(
  input: unknown,
): Promise<ProjectActionResult> {
  const parsed = parseCreateProjectInput(input);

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
      error: "You must be logged in to create a project.",
    };
  }

  const { error } = await supabase.from("projects").insert({
    user_id: user.id,
    name: parsed.data.name,
    description: parsed.data.description,
  });

  if (error) {
    console.error("Project creation failed.");

    return {
      success: false,
      error: "Unable to create project. Please try again.",
    };
  }

  return { success: true };
}

export async function updateProjectAction(
  input: unknown,
): Promise<ProjectActionResult> {
  const parsed = parseUpdateProjectInput(input);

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
      error: "You must be logged in to update a project.",
    };
  }

  const { data, error } = await supabase
    .from("projects")
    .update({
      name: parsed.data.name,
      description: parsed.data.description,
    })
    .eq("id", parsed.data.projectId)
    .eq("user_id", user.id)
    .select("id")
    .maybeSingle();

  if (error) {
    console.error("Project update failed.");

    return {
      success: false,
      error: "Unable to update project. Please try again.",
    };
  }

  if (!data) {
    return {
      success: false,
      error: "Project not found or you do not have access.",
    };
  }

  return { success: true };
}
