import "server-only";

import { cache } from "react";

import type {
  PaletteCardData,
  PaletteDetailServerData,
  VisualizerPalette,
} from "@/lib/types";

import {
  PALETTE_CARD_SELECT,
  PALETTE_DETAIL_SELECT,
  VISUALIZER_PALETTE_SELECT,
  mapPaletteCardRow,
  mapVisualizerPaletteRow,
} from "@/lib/queries/palette-selections";
import { createClient } from "@/lib/supabase/server";
import { parseRandomPalettePoolInput } from "@/lib/utils/random-palette-pool";

async function fetchPaletteByIdUncached(
  id: number,
): Promise<PaletteDetailServerData | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("palettes")
    .select(PALETTE_DETAIL_SELECT)
    .eq("id", id)
    .eq("status", "published")
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to fetch palette: ${error.message}`);
  }

  if (!data) return null;

  return {
    id: data.id,
    is_free: data.is_free,
    creation_method: data.creation_method,
    inspiration_sources: data.inspiration_sources,
    filters: data.filters,
    identity: data.identity
      ? {
          name: data.identity.name,
          slug: data.identity.slug,
          short_description: data.identity.short_description,
          long_description: data.identity.long_description,
          story: data.identity.story,
          tagline: data.identity.tagline,
          author: data.identity.author,
          best_for: data.identity.best_for,
        }
      : null,
    colors: [...(data.colors ?? [])]
      .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
      .map((color) => ({
        id: color.id,
        hex: color.hex,
        name: color.name,
        role: color.role,
        position: color.position,
      })),
  };
}

export const fetchPaletteById = cache(fetchPaletteByIdUncached);

async function fetchVisualizerPaletteByIdUncached(
  id: number,
): Promise<VisualizerPalette | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("palettes")
    .select(VISUALIZER_PALETTE_SELECT)
    .eq("id", id)
    .eq("status", "published")
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to fetch palette: ${error.message}`);
  }

  if (!data?.identity?.slug) return null;

  return mapVisualizerPaletteRow(data);
}

export const fetchVisualizerPaletteById = cache(
  fetchVisualizerPaletteByIdUncached,
);

export async function fetchSimilarPalettes(
  paletteId: number,
): Promise<PaletteCardData[]> {
  const supabase = await createClient();

  const runSimilarPalettes = () =>
    supabase.rpc("get_similar_palettes", {
      p_palette_id: paletteId,
      p_limit: 15,
    });

  let { data: matches, error: matchError } = await runSimilarPalettes();

  if (
    matchError &&
    /fetch failed|ECONNRESET|ETIMEDOUT|ENOTFOUND|network/i.test(
      matchError.message,
    )
  ) {
    await new Promise((resolve) => setTimeout(resolve, 200));
    ({ data: matches, error: matchError } = await runSimilarPalettes());
  }

  if (matchError) {
    throw new Error(`Failed to fetch similar palettes: ${matchError.message}`);
  }

  if (!matches?.length) return [];

  const rankedIds = matches.map((match) => match.palette_id);

  const { data, error } = await supabase
    .from("palettes")
    .select(PALETTE_CARD_SELECT)
    .in("id", rankedIds)
    .eq("status", "published");

  if (error) {
    throw new Error(
      `Failed to fetch similar palette details: ${error.message}`,
    );
  }

  const paletteMap = new Map<number, PaletteCardData>(
    (data ?? []).map((palette) => [palette.id, mapPaletteCardRow(palette)]),
  );

  return rankedIds
    .map((id) => paletteMap.get(id))
    .filter((palette): palette is PaletteCardData => palette !== undefined);
}

export async function fetchRandomPalettePool(
  limit = 8,
  excludePaletteId?: number,
): Promise<VisualizerPalette[]> {
  const input = parseRandomPalettePoolInput(limit, excludePaletteId);

  if (!input) return [];

  const supabase = await createClient();
  const excludedId = input.excludePaletteId;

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

  if (total === 0) return [];

  const size = Math.min(input.limit, total);
  const offset = Math.floor(Math.random() * Math.max(1, total - size + 1));

  let query = supabase
    .from("palettes")
    .select(VISUALIZER_PALETTE_SELECT)
    .eq("status", "published");

  if (excludeCurrent && excludedId !== null) {
    query = query.neq("id", excludedId);
  }

  const { data, error } = await query
    .order("id", { ascending: true })
    .range(offset, offset + size - 1);

  if (error) {
    throw new Error(`Failed to load random palettes: ${error.message}`);
  }

  return (data ?? [])
    .filter((palette) => Boolean(palette.identity?.slug))
    .map((palette) => mapVisualizerPaletteRow(palette));
}

export type PaletteDetails = PaletteDetailServerData;
