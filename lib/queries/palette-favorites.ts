import { createClient } from "@/lib/supabase/client";
import {
  PALETTE_CARD_SELECT,
  PALETTE_CARD_SELECT_WITH_STATUS,
  mapPaletteCardRow,
} from "@/lib/queries/palette-selections";
import type { PaletteCardData } from "@/lib/types";
import { isPositiveSafeInteger } from "@/lib/utils/account-validation";

interface SetPaletteFavoriteParams {
  paletteId: number;
  isFavorite: boolean;
}

export async function fetchFavoritePaletteIds(expectedUserId?: string) {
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
    .from("palette_favorites")
    .select("palette_id")
    .eq("user_id", user.id);

  if (error) {
    throw new Error("Unable to load favorite palettes. Please try again.");
  }

  return (data ?? []).map((favorite) => favorite.palette_id);
}

export async function fetchRecentFavoritePalettes(expectedUserId?: string) {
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
    .from("palette_favorites")
    .select(
      `
      created_at,
      palette:palettes(${PALETTE_CARD_SELECT_WITH_STATUS})
    `,
    )
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(4);

  if (error) {
    throw new Error("Unable to load favorite palettes. Please try again.");
  }

  return (data ?? []).flatMap(({ palette }) => {
    if (!palette || palette.status !== "published") return [];

    return [mapPaletteCardRow(palette)];
  });
}

export async function setPaletteFavorite({
  paletteId,
  isFavorite,
}: SetPaletteFavoriteParams) {
  if (!isPositiveSafeInteger(paletteId) || typeof isFavorite !== "boolean") {
    throw new Error("Invalid favorite request.");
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
    throw new Error("You must be logged in to manage favorites.");
  }

  if (isFavorite) {
    const { error } = await supabase.from("palette_favorites").insert({
      user_id: user.id,
      palette_id: paletteId,
    });

    if (error && error.code !== "23505") {
      throw new Error("Unable to add favorite. Please try again.");
    }
  } else {
    const { error } = await supabase
      .from("palette_favorites")
      .delete()
      .eq("user_id", user.id)
      .eq("palette_id", paletteId);

    if (error) {
      throw new Error("Unable to remove favorite. Please try again.");
    }
  }

  return { paletteId, isFavorite };
}

interface FetchFavoritePalettesParams {
  page: number;
  pageSize: number;
}

export async function fetchFavoritePalettes(
  { page, pageSize }: FetchFavoritePalettesParams,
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
    data: favoriteItems,
    count,
    error: favoritesError,
  } = await supabase
    .from("palette_favorites")
    .select("palette_id, created_at", { count: "exact" })
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .order("palette_id", { ascending: false })
    .range(from, to);

  if (favoritesError) {
    throw new Error("Unable to load favorite palettes. Please try again.");
  }

  const totalCount = count ?? 0;
  const paletteIds = (favoriteItems ?? []).map((item) => item.palette_id);

  if (paletteIds.length === 0) {
    return { palettes: [], totalCount };
  }

  const { data, error } = await supabase
    .from("palettes")
    .select(PALETTE_CARD_SELECT)
    .in("id", paletteIds)
    .eq("status", "published");

  if (error) {
    throw new Error("Unable to load favorite palettes. Please try again.");
  }

  const paletteMap = new Map<number, PaletteCardData>(
    (data ?? []).map((palette) => [palette.id, mapPaletteCardRow(palette)]),
  );

  const palettes = paletteIds
    .map((id) => paletteMap.get(id))
    .filter((palette) => palette !== undefined);

  return { palettes, totalCount };
}
