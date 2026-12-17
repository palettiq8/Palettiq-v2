import "server-only";

import { cache } from "react";
import { unstable_cache } from "next/cache";

import { getPublicSupabaseConfig } from "@/lib/config/public-env";
import { buildPaletteLandingFilters } from "@/lib/palette-landing-filters";
import { getPaletteLandingByPath } from "@/lib/palette-landings";

export interface PaletteLandingEligibility {
  totalCount: number;
  isIndexable: boolean;
}

interface FilteredPaletteRow {
  palette_id?: number;
  total_count?: number;
}

const ELIGIBILITY_REVALIDATE_SECONDS = 3600;

const getCachedPaletteLandingEligibility = unstable_cache(
  async (landingPath: string): Promise<PaletteLandingEligibility> => {
    const landing = getPaletteLandingByPath(landingPath);

    if (!landing) {
      throw new Error(`Unknown palette landing page: ${landingPath}`);
    }

    const { url, publishableKey } = getPublicSupabaseConfig();
    const filters = buildPaletteLandingFilters(landing);
    const response = await fetch(
      `${url.replace(/\/$/, "")}/rest/v1/rpc/get_filtered_palettes`,
      {
        method: "POST",
        headers: {
          apikey: publishableKey,
          Authorization: `Bearer ${publishableKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          p_filters: filters,
          p_sort_by: "all",
          p_search: "",
          p_page: 1,
          p_page_size: 1,
        }),
      },
    );

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(
        `Failed to evaluate palette landing eligibility (${response.status}): ${detail.slice(0, 200)}`,
      );
    }

    const rows = (await response.json()) as FilteredPaletteRow[];

    if (!Array.isArray(rows)) {
      throw new Error("Failed to evaluate palette landing eligibility: invalid response.");
    }

    if (rows.length === 0) {
      return { totalCount: 0, isIndexable: false };
    }

    const totalCount = rows[0]?.total_count;

    if (typeof totalCount !== "number" || !Number.isFinite(totalCount)) {
      throw new Error(
        "Failed to evaluate palette landing eligibility: total_count is unavailable.",
      );
    }

    return {
      totalCount,
      isIndexable: totalCount > 0,
    };
  },
  ["palette-landing-eligibility-v1"],
  { revalidate: ELIGIBILITY_REVALIDATE_SECONDS },
);

export const getPaletteLandingEligibility = cache(
  getCachedPaletteLandingEligibility,
);
