import "server-only";

import type { Palette } from "@/lib/types";

import { createClient } from "@/lib/supabase/server";

const RANDOM_PALETTE_SELECT = `
  *,
  identity:palette_identities(*),
  colors:palette_colors(*),
  stats:palette_stats(*)
`;

export async function fetchPaletteById(id: number) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("palettes")
    .select(
      `
      *,
      identity:palette_identities(*),
      colors:palette_colors(*),
      stats:palette_stats(*)
    `,
    )
    .eq("id", id)
    .eq("status", "published")
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to fetch palette: ${error.message}`);
  }

  if (!data) return null;

  return {
    ...data,
    colors: [...(data.colors ?? [])].sort(
      (a, b) => (a.position ?? 0) - (b.position ?? 0),
    ),
  };
}

export async function fetchSimilarPalettes(paletteId: number) {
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
    .select(
      `
      *,
      identity:palette_identities(*),
      colors:palette_colors(*),
      stats:palette_stats(*)
    `,
    )
    .in("id", rankedIds)
    .eq("status", "published");

  if (error) {
    throw new Error(
      `Failed to fetch similar palette details: ${error.message}`,
    );
  }

  const paletteMap = new Map(
    (data ?? []).map((palette) => [
      palette.id,
      {
        ...palette,
        colors: [...(palette.colors ?? [])].sort(
          (a, b) => (a.position ?? 0) - (b.position ?? 0),
        ),
      },
    ]),
  );

  return rankedIds
    .map((id) => paletteMap.get(id))
    .filter((palette) => palette !== undefined);
}

export async function fetchRandomPalettePool(
  limit = 8,
  excludePaletteId?: number,
): Promise<Palette[]> {
  const supabase = await createClient();
  const excludedId =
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

  if (total === 0) return [];

  const size = Math.min(Math.max(limit, 1), total);
  const offset = Math.floor(Math.random() * Math.max(1, total - size + 1));

  let query = supabase
    .from("palettes")
    .select(RANDOM_PALETTE_SELECT)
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
    .filter(
      (
        palette,
      ): palette is typeof palette & {
        identity: NonNullable<typeof palette.identity>;
      } => Boolean(palette.identity?.slug),
    )
    .map((palette) => ({
      ...palette,
      colors: [...(palette.colors ?? [])].sort(
        (first, second) => (first.position ?? 0) - (second.position ?? 0),
      ),
    }));
}

export type PaletteDetails = NonNullable<
  Awaited<ReturnType<typeof fetchPaletteById>>
>;
