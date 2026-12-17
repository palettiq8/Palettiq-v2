"use client";

import { Suspense, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";

import { Search } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

import PaletteFiltersDrawer from "@/components/Palettes/PaletteFiltersDrawer";
import { isPaletteLandingPath } from "@/lib/palette-landings";
import { buildPaletteExploreHref } from "@/lib/utils/palette-explore-url";
import {
  createEmptyPaletteFilters,
  usePalettesExploreStore,
} from "@/store/usePalettesExploreStore";

export function arePaletteControlsHidden(pathname: string) {
  return pathname !== "/" && !isPaletteLandingPath(pathname);
}

function HeaderSearchContent() {
  const pathname = usePathname();

  const isHiddenPage = arePaletteControlsHidden(pathname);

  const searchQuery = usePalettesExploreStore((state) => state.searchQuery);
  const setSearchQuery = usePalettesExploreStore(
    (state) => state.setSearchQuery,
  );

  if (isHiddenPage) return null;

  if (isPaletteLandingPath(pathname)) {
    return <LandingHeaderSearch key={pathname} />;
  }

  return (
    <InputGroup className="w-full">
      <InputGroupInput
        placeholder="Search palettes by name..."
        aria-label="Search palettes by name"
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
      />
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
    </InputGroup>
  );
}

function LandingHeaderSearch() {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState("");
  const setExploreStateFromUrl = usePalettesExploreStore(
    (state) => state.setExploreStateFromUrl,
  );
  const setSimilarPalette = usePalettesExploreStore(
    (state) => state.setSimilarPalette,
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = searchValue.trim();
    const filters = createEmptyPaletteFilters();

    setExploreStateFromUrl({
      filters,
      sortBy: "all",
      searchQuery: query,
    });
    setSimilarPalette(null);

    router.push(
      buildPaletteExploreHref({
        filters,
        sortBy: "all",
        searchQuery: query,
        page: 1,
      }),
    );
  };

  return (
    <form
      role="search"
      className="w-full"
      onSubmit={handleSubmit}
      aria-label="Search palettes"
    >
      <InputGroup className="w-full">
        <InputGroupInput
          placeholder="Search palettes by name..."
          aria-label="Search palettes by name"
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
        />
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
      </InputGroup>
    </form>
  );
}

function HeaderFiltersContent() {
  const pathname = usePathname();

  if (arePaletteControlsHidden(pathname)) return null;

  return <PaletteFiltersDrawer />;
}

export function HeaderSearch() {
  return (
    <Suspense fallback={null}>
      <HeaderSearchContent />
    </Suspense>
  );
}

export function HeaderFilters() {
  return (
    <Suspense fallback={null}>
      <HeaderFiltersContent />
    </Suspense>
  );
}
