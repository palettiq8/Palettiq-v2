import "server-only";

import { unstable_cache } from "next/cache";

import {
  EnvironmentConfigError,
  getPublicSupabaseConfig,
} from "@/lib/config/public-env";
import {
  getUtcDateKey,
  selectDailyFeaturedPalettes,
  type FeaturedPaletteCandidate,
} from "@/lib/utils/featured-palette-selection";

type PaletteRow = {
  id: number;
  identity:
    | {
        name: string;
        slug: string;
      }
    | null;
  colors:
    | Array<{
        hex: string | null;
        position: number | null;
      }>
    | null;
};

const CANDIDATE_SELECT =
  "id,identity:palette_identities(name,slug),colors:palette_colors(hex,position)";

const getPublishedPaletteCandidates = unstable_cache(
  async (): Promise<FeaturedPaletteCandidate[]> => {
    let supabaseUrl: string;
    let supabaseKey: string;

    try {
      ({ url: supabaseUrl, publishableKey: supabaseKey } =
        getPublicSupabaseConfig());
    } catch (error) {
      console.error(
        "[featured-palettes]",
        error instanceof EnvironmentConfigError
          ? error.message
          : "Supabase configuration is invalid.",
      );
      return [];
    }

    const params = new URLSearchParams({
      select: CANDIDATE_SELECT,
      status: "eq.published",
      order: "id.asc",
      limit: "5000",
    });

    const response = await fetch(
      `${supabaseUrl}/rest/v1/palettes?${params.toString()}`,
      {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
      },
    );

    if (!response.ok) {
      console.error(
        "[featured-palettes] Failed to load published palettes",
        response.status,
      );
      return [];
    }

    const rows = (await response.json()) as PaletteRow[];

    return rows
      .filter(
        (palette): palette is PaletteRow & {
          identity: NonNullable<PaletteRow["identity"]>;
        } => Boolean(palette.identity?.name && palette.identity?.slug),
      )
      .map((palette) => ({
        id: palette.id,
        name: palette.identity.name,
        slug: palette.identity.slug,
        colors: [...(palette.colors ?? [])]
          .sort(
            (first, second) =>
              (first.position ?? 0) - (second.position ?? 0),
          )
          .map((color) => ({ hex: color.hex })),
      }));
  },
  ["featured-palette-candidates-v1"],
  {
    revalidate: 86400,
  },
);

export async function fetchFeaturedPalettes(
  limit = 6,
  date = new Date(),
): Promise<FeaturedPaletteCandidate[]> {
  const candidates = await getPublishedPaletteCandidates();

  return selectDailyFeaturedPalettes(
    candidates,
    getUtcDateKey(date),
    limit,
  );
}
