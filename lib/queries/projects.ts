import { createClient } from "@/lib/supabase/client";
import { isPositiveSafeInteger } from "@/lib/utils/account-validation";

interface FetchProjectsParams {
  search?: string;
}

function escapeLikePattern(value: string) {
  return value.replace(/[\\%_]/g, "\\$&");
}

export async function fetchProjects(
  { search = "" }: FetchProjectsParams = {},
  expectedUserId?: string,
) {
  const supabase = createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) {
    throw new Error("Unable to verify your session. Please try again.");
  }

  if (expectedUserId !== undefined && user?.id !== expectedUserId) {
    throw new Error("Unable to verify your session. Please try again.");
  }

  if (!user) {
    throw new Error("You must be logged in to view projects.");
  }

  const normalizedSearch = search.trim();

  let query = supabase
    .from("projects")
    .select(
      `
      id,
      name,
      description,
      updated_at,
      palette_saves(count)
    `,
    )
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false });

  if (normalizedSearch) {
    query = query.ilike("name", `%${escapeLikePattern(normalizedSearch)}%`);
  }

  const { data, error } = await query;

  if (error) throw new Error("Unable to load projects. Please try again.");

  return (data ?? []).map((project) => ({
    ...project,
    paletteCount: project.palette_saves?.[0]?.count ?? 0,
  }));
}

export async function deleteProject(projectId: number) {
  if (!isPositiveSafeInteger(projectId)) {
    throw new Error("Invalid project ID.");
  }

  const supabase = createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) {
    throw new Error("Unable to verify your session. Please try again.");
  }

  if (!user) {
    throw new Error("You must be logged in to delete a project.");
  }

  const { error } = await supabase
    .from("projects")
    .delete()
    .eq("id", projectId)
    .eq("user_id", user.id);

  if (error) {
    throw new Error("Unable to delete project. Please try again.");
  }
}
