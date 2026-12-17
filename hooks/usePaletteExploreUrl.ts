"use client";

import { useEffect, useRef, useState } from "react";
import {
  usePalettesExploreStore,
  type PaletteFilters,
  type SortValue,
} from "@/store/usePalettesExploreStore";
import {
  parsePaletteExploreUrl,
  serializePaletteExploreUrl,
} from "@/lib/utils/palette-explore-url";

export function usePaletteExploreUrl(landingPath?: string) {
  const [page, setPage] = useState(1);
  const [isExploreStateRestored, setIsExploreStateRestored] = useState(false);

  const appliedFilters = usePalettesExploreStore(
    (state) => state.appliedFilters,
  );
  const sortBy = usePalettesExploreStore((state) => state.sortBy);
  const searchQuery = usePalettesExploreStore((state) => state.searchQuery);
  const setExploreStateFromUrl = usePalettesExploreStore(
    (state) => state.setExploreStateFromUrl,
  );

  const [debouncedSearch, setDebouncedSearch] = useState(searchQuery);

  const previousQueryStateRef = useRef<{
    filters: PaletteFilters;
    sortBy: SortValue;
    searchQuery: string;
  } | null>(null);

  useEffect(() => {
    if (landingPath) {
      const landingPrevious = previousQueryStateRef.current;

      if (landingPrevious) {
        const filtersChanged =
          JSON.stringify(landingPrevious.filters) !==
          JSON.stringify(appliedFilters);
        const sortChanged = landingPrevious.sortBy !== sortBy;
        const searchChanged =
          landingPrevious.searchQuery !== debouncedSearch;

        if (filtersChanged || sortChanged || searchChanged) {
          setPage(1);
        }
      }

      previousQueryStateRef.current = {
        filters: appliedFilters,
        sortBy,
        searchQuery: debouncedSearch,
      };
      return;
    }

    if (!isExploreStateRestored || previousQueryStateRef.current === null) {
      return;
    }

    const previous = previousQueryStateRef.current;
    const filtersChanged =
      JSON.stringify(previous.filters) !== JSON.stringify(appliedFilters);
    const sortChanged = previous.sortBy !== sortBy;
    const searchChanged = previous.searchQuery !== debouncedSearch;

    const queryChanged = filtersChanged || sortChanged || searchChanged;
    const nextPage = queryChanged ? 1 : page;

    if (queryChanged) setPage(1);

    const queryString = serializePaletteExploreUrl({
      filters: appliedFilters,
      sortBy,
      searchQuery: debouncedSearch,
      page: nextPage,
    });

    const nextUrl = `${window.location.pathname}${
      queryString ? `?${queryString}` : ""
    }${window.location.hash}`;

    const currentUrl =
      window.location.pathname + window.location.search + window.location.hash;

    if (nextUrl !== currentUrl) {
      const isSearchOnlyChange =
        searchChanged && !filtersChanged && !sortChanged;

      if (isSearchOnlyChange) {
        window.history.replaceState(null, "", nextUrl);
      } else {
        window.history.pushState(null, "", nextUrl);
      }
    }

    previousQueryStateRef.current = {
      filters: appliedFilters,
      sortBy,
      searchQuery: debouncedSearch,
    };
  }, [
    landingPath,
    isExploreStateRestored,
    appliedFilters,
    sortBy,
    debouncedSearch,
    page,
  ]);

  useEffect(() => {
    if (landingPath) return;

    const restoreFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const urlState = parsePaletteExploreUrl(params);

      previousQueryStateRef.current = {
        filters: urlState.filters,
        sortBy: urlState.sortBy,
        searchQuery: urlState.searchQuery,
      };

      setExploreStateFromUrl({
        filters: urlState.filters,
        sortBy: urlState.sortBy,
        searchQuery: urlState.searchQuery,
      });

      setDebouncedSearch(urlState.searchQuery);
      setPage(urlState.page);
      setIsExploreStateRestored(true);
    };

    restoreFromUrl();
    window.addEventListener("popstate", restoreFromUrl);

    return () => window.removeEventListener("popstate", restoreFromUrl);
  }, [landingPath, setExploreStateFromUrl]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
    }, 300);

    return () => clearTimeout(timeout);
  }, [searchQuery]);

  const handlePageChange = (nextPage: number, totalPages: number) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === page) return;

    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return {
    page,
    debouncedSearch,
    appliedFilters,
    sortBy,
    handlePageChange,
  };
}
