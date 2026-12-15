"use server";

import { createClient } from "@/lib/supabase/server";
import {
  fetchPaletteById,
  fetchSimilarPalettes,
} from "@/lib/queries/palette-details";

export async function getSimilarPalettesAction(paletteId: number) {
  if (!Number.isSafeInteger(paletteId) || paletteId <= 0) {
    return [];
  }

  return fetchSimilarPalettes(paletteId);
}

export async function getRandomPaletteAction(excludePaletteId?: number) {
  const supabase = await createClient();
  const excludedId: number | null =
    typeof excludePaletteId === "number" &&
    Number.isSafeInteger(excludePaletteId) &&
    excludePaletteId > 0
      ? excludePaletteId
      : null;

  const countPublished = async (excludeId: number | null) => {
    let query = supabase
      .from("palettes")
      .select("id", { count: "exact", head: true })
      .eq("status", "published");

    if (excludeId !== null) {
      query = query.neq("id", excludeId);
    }

    const { count, error } = await query;

    if (error) {
      throw new Error(`Failed to count published palettes: ${error.message}`);
    }

    return count ?? 0;
  };

  let excludeCurrent = excludedId !== null;
  let total = await countPublished(excludedId);

  if (total === 0 && excludedId !== null) {
    excludeCurrent = false;
    total = await countPublished(null);
  }

  if (total === 0) return null;

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const offset = Math.floor(Math.random() * total);
    let query = supabase
      .from("palettes")
      .select("id")
      .eq("status", "published");

    if (excludeCurrent && excludedId !== null) {
      query = query.neq("id", excludedId);
    }

    const { data, error } = await query
      .order("id", { ascending: true })
      .range(offset, offset)
      .maybeSingle();

    if (error) {
      throw new Error(`Failed to choose a random palette: ${error.message}`);
    }

    if (!data) continue;

    const palette = await fetchPaletteById(data.id);

    if (palette?.identity?.slug) {
      return palette;
    }
  }

  return null;
}
