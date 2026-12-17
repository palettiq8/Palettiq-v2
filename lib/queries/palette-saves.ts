import { createClient } from "@/lib/supabase/client";
import {
  PALETTE_CARD_SELECT,
  PALETTE_CARD_SELECT_WITH_STATUS,
  mapPaletteCardRow,
} from "@/lib/queries/palette-selections";
import type { PaletteCardData } from "@/lib/types";
import { isPositiveSafeInteger } from "@/lib/utils/account-validation";

interface SavePaletteToProjectsParams {
  paletteId: number;
  projectIds: number[];
}

interface ExistingProject {
  id: number;
  name: string;
}

interface SavePaletteToProjectsResult {
  addedProjectIds: number[];
  alreadyAddedProjects: ExistingProject[];
}

interface SetNormalPaletteSaveParams {
  paletteId: number;
  isSaved: boolean;
}

export async function savePaletteToProjects({
  paletteId,
  projectIds,
}: SavePaletteToProjectsParams): Promise<SavePaletteToProjectsResult> {
  const supabase = createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) {
    throw new Error("Unable to verify your session. Please try again.");
  }

  if (!user) {
    throw new Error("You must be logged in to save palettes.");
  }

  if (!isPositiveSafeInteger(paletteId)) {
    throw new Error("Invalid palette ID.");
  }

  if (
    !Array.isArray(projectIds) ||
    !projectIds.every((projectId) => isPositiveSafeInteger(projectId))
  ) {
    throw new Error("Invalid project selection.");
  }

  const uniqueProjectIds = [...new Set(projectIds)];

  if (uniqueProjectIds.length === 0) {
    throw new Error("Please select at least one project.");
  }

  const { data: ownedProjects, error: ownershipError } = await supabase
    .from("projects")
    .select("id")
    .eq("user_id", user.id)
    .in("id", uniqueProjectIds);

  if (ownershipError) {
    throw new Error("Unable to verify selected projects. Please try again.");
  }

  if ((ownedProjects ?? []).length !== uniqueProjectIds.length) {
    throw new Error("One or more selected projects are not available.");
  }

  const { data: existingSaves, error: checkError } = await supabase
    .from("palette_saves")
    .select("project_id")
    .eq("user_id", user.id)
    .eq("palette_id", paletteId)
    .in("project_id", uniqueProjectIds);

  if (checkError) {
    throw new Error("Unable to check saved palettes. Please try again.");
  }

  const existingProjectIds = new Set(
    (existingSaves ?? [])
      .map((save) => save.project_id)
      .filter((id): id is number => id !== null),
  );

  let alreadyAddedProjects: ExistingProject[] = [];

  if (existingProjectIds.size > 0) {
    const { data: projects, error: projectsError } = await supabase
      .from("projects")
      .select("id, name")
      .eq("user_id", user.id)
      .in("id", [...existingProjectIds]);

    if (projectsError) {
      throw new Error("Unable to load selected projects. Please try again.");
    }

    alreadyAddedProjects = projects ?? [];
  }

  const newProjectIds = uniqueProjectIds.filter(
    (id) => !existingProjectIds.has(id),
  );

  if (newProjectIds.length > 0) {
    const newSaves = newProjectIds.map((projectId) => ({
      user_id: user.id,
      palette_id: paletteId,
      project_id: projectId,
    }));

    const { error: insertError } = await supabase
      .from("palette_saves")
      .insert(newSaves);

    if (insertError) {
      throw new Error("Unable to save palette to projects. Please try again.");
    }
  }

  return {
    addedProjectIds: newProjectIds,
    alreadyAddedProjects,
  };
}

export async function fetchNormalSavedPaletteIds(expectedUserId?: string) {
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

  if (!user) return [];

  const { data, error } = await supabase
    .from("palette_saves")
    .select("palette_id")
    .eq("user_id", user.id)
    .is("project_id", null);

  if (error) {
    throw new Error("Unable to load saved palettes. Please try again.");
  }

  return (data ?? []).map((item) => item.palette_id);
}

export async function fetchRecentNormalSavedPalettes(expectedUserId?: string) {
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

  if (!user) return [];

  const { data, error } = await supabase
    .from("palette_saves")
    .select(
      `
      created_at,
      palette:palettes(${PALETTE_CARD_SELECT_WITH_STATUS})
    `,
    )
    .eq("user_id", user.id)
    .is("project_id", null)
    .order("created_at", { ascending: false })
    .limit(4);

  if (error) {
    throw new Error("Unable to load saved palettes. Please try again.");
  }

  return (data ?? []).flatMap(({ palette }) => {
    if (!palette || palette.status !== "published") return [];

    return [mapPaletteCardRow(palette)];
  });
}

export async function setNormalPaletteSave({
  paletteId,
  isSaved,
}: SetNormalPaletteSaveParams) {
  if (!isPositiveSafeInteger(paletteId) || typeof isSaved !== "boolean") {
    throw new Error("Invalid palette save request.");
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
    throw new Error("You must be logged in to save palettes.");
  }

  if (isSaved) {
    const { error } = await supabase.from("palette_saves").insert({
      user_id: user.id,
      palette_id: paletteId,
      project_id: null,
    });

    if (error && error.code !== "23505") {
      throw new Error("Unable to save palette. Please try again.");
    }
  } else {
    const { error } = await supabase
      .from("palette_saves")
      .delete()
      .eq("user_id", user.id)
      .eq("palette_id", paletteId)
      .is("project_id", null);

    if (error) {
      throw new Error("Unable to remove saved palette. Please try again.");
    }
  }

  return { paletteId, isSaved };
}

interface FetchNormalSavedPalettesParams {
  page: number;
  pageSize: number;
}

export async function fetchNormalSavedPalettes(
  { page, pageSize }: FetchNormalSavedPalettesParams,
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
    return { palettes: [], totalCount: 0 };
  }

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const {
    data: savedItems,
    count,
    error: savesError,
  } = await supabase
    .from("palette_saves")
    .select("palette_id, created_at", { count: "exact" })
    .eq("user_id", user.id)
    .is("project_id", null)
    .order("created_at", { ascending: false })
    .order("palette_id", { ascending: false })
    .range(from, to);

  if (savesError) {
    throw new Error("Unable to load saved palettes. Please try again.");
  }

  const totalCount = count ?? 0;
  const paletteIds = (savedItems ?? []).map((item) => item.palette_id);

  if (paletteIds.length === 0) {
    return { palettes: [], totalCount };
  }

  const { data, error } = await supabase
    .from("palettes")
    .select(PALETTE_CARD_SELECT)
    .in("id", paletteIds)
    .eq("status", "published");

  if (error) {
    throw new Error("Unable to load saved palettes. Please try again.");
  }

  const paletteMap = new Map<number, PaletteCardData>(
    (data ?? []).map((palette) => [palette.id, mapPaletteCardRow(palette)]),
  );

  const palettes = paletteIds
    .map((id) => paletteMap.get(id))
    .filter((palette) => palette !== undefined);

  return { palettes, totalCount };
}

interface FetchProjectPalettesParams {
  projectId: number;
  page: number;
  pageSize: number;
}

export async function fetchProjectPalettes(
  { projectId, page, pageSize }: FetchProjectPalettesParams,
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
    return { palettes: [], totalCount: 0 };
  }

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const {
    data: savedItems,
    count,
    error: savesError,
  } = await supabase
    .from("palette_saves")
    .select("palette_id, created_at", { count: "exact" })
    .eq("user_id", user.id)
    .eq("project_id", projectId)
    .order("created_at", { ascending: false })
    .order("palette_id", { ascending: false })
    .range(from, to);

  if (savesError) {
    throw new Error("Unable to load saved palettes. Please try again.");
  }

  const totalCount = count ?? 0;
  const paletteIds = (savedItems ?? []).map((item) => item.palette_id);

  if (paletteIds.length === 0) {
    return { palettes: [], totalCount };
  }

  const { data, error } = await supabase
    .from("palettes")
    .select(PALETTE_CARD_SELECT)
    .in("id", paletteIds)
    .eq("status", "published");

  if (error) {
    throw new Error("Unable to load project palettes. Please try again.");
  }

  const paletteMap = new Map<number, PaletteCardData>(
    (data ?? []).map((palette) => [palette.id, mapPaletteCardRow(palette)]),
  );

  const palettes = paletteIds
    .map((id) => paletteMap.get(id))
    .filter((palette) => palette !== undefined);

  return { palettes, totalCount };
}

interface RemovePaletteFromProjectParams {
  paletteId: number;
  projectId: number;
}

export async function removePaletteFromProject({
  paletteId,
  projectId,
}: RemovePaletteFromProjectParams) {
  if (
    !isPositiveSafeInteger(paletteId) ||
    !isPositiveSafeInteger(projectId)
  ) {
    throw new Error("Invalid project palette request.");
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
    throw new Error("You must be logged in to remove palettes.");
  }

  const { error } = await supabase
    .from("palette_saves")
    .delete()
    .eq("user_id", user.id)
    .eq("palette_id", paletteId)
    .eq("project_id", projectId);

  if (error) {
    throw new Error("Unable to remove palette from project. Please try again.");
  }

  return { paletteId, projectId };
}


export async function deleteAllPalettesFromProject(projectId: number) {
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
    throw new Error("You must be logged in to delete project palettes.");
  }

  const { error } = await supabase
    .from("palette_saves")
    .delete()
    .eq("user_id", user.id)
    .eq("project_id", projectId);

  if (error) {
    throw new Error("Unable to remove project palettes. Please try again.");
  }

  return { projectId };
}