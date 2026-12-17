"use client";

import { useCallback, type MouseEvent } from "react";

import { isPaletteLandingPath } from "@/lib/palette-landings";
import {
  createEmptyPaletteFilters,
  usePalettesExploreStore,
} from "@/store/usePalettesExploreStore";

export function useLandingHomeLinkReset() {
  const setExploreStateFromUrl = usePalettesExploreStore(
    (state) => state.setExploreStateFromUrl,
  );
  const setSimilarPalette = usePalettesExploreStore(
    (state) => state.setSimilarPalette,
  );

  return useCallback(
    (event?: MouseEvent<HTMLAnchorElement>) => {
      if (!isPaletteLandingPath(window.location.pathname)) return;

      if (
        event &&
        (event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey)
      ) {
        return;
      }

      setExploreStateFromUrl({
        filters: createEmptyPaletteFilters(),
        sortBy: "all",
        searchQuery: "",
      });
      setSimilarPalette(null);
    },
    [setExploreStateFromUrl, setSimilarPalette],
  );
}
