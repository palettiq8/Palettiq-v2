"use server";

import {
  fetchRandomPalettePool,
  fetchSimilarPalettes,
} from "@/lib/queries/palette-details";

export async function getSimilarPalettesAction(paletteId: number) {
  if (!Number.isSafeInteger(paletteId) || paletteId <= 0) {
    return [];
  }

  return fetchSimilarPalettes(paletteId);
}

export async function getRandomPalettePoolAction(
  limit = 6,
  excludePaletteId?: number,
) {
  return fetchRandomPalettePool(limit, excludePaletteId);
}
