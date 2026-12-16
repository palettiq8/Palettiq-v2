import type {
  PaletteCardData,
  PaletteCreationMethod,
  PaletteColorSummary,
  PaletteIdentitySummary,
  VisualizerPalette,
} from "@/lib/types";

const CARD_IDENTITY_FIELDS =
  "name, slug, short_description, long_description, tagline, best_for";
const CARD_COLOR_FIELDS = "id, hex, name, role, position";
const CARD_RELATIONS = `
  identity:palette_identities(${CARD_IDENTITY_FIELDS}),
  colors:palette_colors(${CARD_COLOR_FIELDS})
`;

export const PALETTE_CARD_SELECT = `
  id,
  created_at,
  creation_method,
  inspiration_sources,
  ${CARD_RELATIONS}
`;

export const PALETTE_CARD_SELECT_WITH_STATUS = `
  id,
  status,
  created_at,
  creation_method,
  inspiration_sources,
  ${CARD_RELATIONS}
`;

export const PALETTE_DETAIL_SELECT = `
  id,
  is_free,
  creation_method,
  inspiration_sources,
  filters,
  identity:palette_identities(
    name,
    slug,
    short_description,
    long_description,
    story,
    tagline,
    author,
    best_for
  ),
  colors:palette_colors(${CARD_COLOR_FIELDS})
`;

export const VISUALIZER_PALETTE_SELECT = `
  id,
  identity:palette_identities(slug, name),
  colors:palette_colors(id, hex, name, position)
`;

interface PaletteCardRow {
  id: number;
  created_at: string;
  creation_method: PaletteCreationMethod | null;
  inspiration_sources: string | null;
  identity: PaletteIdentitySummary | null;
  colors: PaletteColorSummary[] | null;
}

interface VisualizerPaletteRow {
  id: number;
  identity: {
    slug: string;
    name: string;
  } | null;
  colors: Array<{
    id: number;
    hex: string | null;
    name: string | null;
    position: number | null;
  }> | null;
}

export function mapPaletteCardRow(row: PaletteCardRow): PaletteCardData {
  return {
    id: row.id,
    created_at: row.created_at,
    creation_method: row.creation_method,
    inspiration_sources: row.inspiration_sources,
    identity: row.identity
      ? {
          name: row.identity.name,
          slug: row.identity.slug,
          short_description: row.identity.short_description,
          long_description: row.identity.long_description,
          tagline: row.identity.tagline,
          best_for: row.identity.best_for,
        }
      : null,
    colors: [...(row.colors ?? [])]
      .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
      .map((color) => ({
        id: color.id,
        hex: color.hex,
        name: color.name,
        role: color.role,
        position: color.position,
      })),
  };
}

export function mapVisualizerPaletteRow(
  row: VisualizerPaletteRow,
): VisualizerPalette {
  return {
    id: row.id,
    identity: row.identity
      ? {
          slug: row.identity.slug,
          name: row.identity.name,
        }
      : null,
    colors: [...(row.colors ?? [])]
      .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
      .map((color) => ({
        id: color.id,
        hex: color.hex,
        name: color.name,
      })),
  };
}
