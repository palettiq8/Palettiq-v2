"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import PaletteSkeleton from "@/components/Palettes/PaletteSkeleton";
import PalettesExploreHeader from "@/components/Palettes/PalettesExploreHeader";
import PalettesExplorer from "@/components/Palettes/PalettesExplorer";
import { Button } from "@/components/ui/button";
import { useLandingHomeLinkReset } from "@/hooks/useLandingHomeLinkReset";
import { buildPaletteLandingFilters } from "@/lib/palette-landing-filters";
import { getPaletteLandingByPath } from "@/lib/palette-landings";
import { usePalettesExploreStore } from "@/store/usePalettesExploreStore";

interface PaletteLandingExperienceProps {
  landingPath: string;
}

export function PaletteLandingExperience({
  landingPath,
}: PaletteLandingExperienceProps) {
  const [isReady, setIsReady] = useState(false);
  const setExploreStateFromUrl = usePalettesExploreStore(
    (state) => state.setExploreStateFromUrl,
  );
  const setSimilarPalette = usePalettesExploreStore(
    (state) => state.setSimilarPalette,
  );

  useEffect(() => {
    const landing = getPaletteLandingByPath(landingPath);

    if (!landing) return;

    const filters = buildPaletteLandingFilters(landing);

    const initialize = () => {
      setExploreStateFromUrl({
        filters,
        sortBy: "all",
        searchQuery: "",
      });
      setSimilarPalette(null);
      setIsReady(true);
    };

    initialize();
  }, [landingPath, setExploreStateFromUrl, setSimilarPalette]);

  if (!isReady) {
    return (
      <div
        aria-busy="true"
        className="grid grid-cols-1 gap-2 p-4 pt-0 sm:grid-cols-2 lg:grid-cols-3"
      >
        {Array.from({ length: 12 }).map((_, index) => (
          <PaletteSkeleton key={index} />
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 pt-6">
        <p className="text-sm text-muted-foreground">
          Changing filters opens the full Explore view with your combined selections.
        </p>
        <ExploreAllLink />
      </div>

      <PalettesExploreHeader landingPath={landingPath} />
      <PalettesExplorer landingPath={landingPath} />
    </>
  );
}

function ExploreAllLink() {
  const handleHomeClick = useLandingHomeLinkReset();

  return (
    <Button
      variant="outline"
      size="sm"
      nativeButton={false}
      render={<Link href="/" onClick={handleHomeClick} />}
    >
      Continue exploring
      <ArrowRight />
    </Button>
  );
}
