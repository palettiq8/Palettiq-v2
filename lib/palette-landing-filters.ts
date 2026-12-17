import {
  createEmptyPaletteFilters,
  type PaletteFilters,
} from "@/store/usePalettesExploreStore";
import type { PaletteLandingConfig } from "@/lib/palette-landings";

export function buildPaletteLandingFilters(
  landing: PaletteLandingConfig,
): PaletteFilters {
  const filters = createEmptyPaletteFilters();

  for (const selection of landing.selections) {
    filters[selection.filterKey] = [selection.value];
  }

  return filters;
}
