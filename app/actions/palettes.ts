"use server";

import {
  fetchRandomPalettePool,
  fetchSimilarPalettes,
} from "@/lib/queries/palette-details";
import { parseRandomPalettePoolInput } from "@/lib/utils/random-palette-pool";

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
  const input = parseRandomPalettePoolInput(limit, excludePaletteId);

  if (!input) {
    return [];
  }

  return fetchRandomPalettePool(
    input.limit,
    input.excludePaletteId ?? undefined,
  );
}
