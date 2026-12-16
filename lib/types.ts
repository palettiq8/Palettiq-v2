
import type { Database } from "./database.types";

// =========================================
// Database Types
// =========================================

type Tables = Database["public"]["Tables"];

export type PaletteIdentity = Tables["palette_identities"]["Row"];
export type PaletteColor = Tables["palette_colors"]["Row"];
export type PaletteStats = Tables["palette_stats"]["Row"];
export type PaletteActivity = Tables["palette_activities"]["Row"];
export type Project = Tables["projects"]["Row"];

export type PaletteCreationMethod =
  Database["public"]["Enums"]["palettecreatedby"];

export type PaletteStatus = Database["public"]["Enums"]["palettestatus"];
export type ColorRole = Database["public"]["Enums"]["colorrole"];
export type PaletteActivityType =
  Database["public"]["Enums"]["paletteactivitytype"];

// =========================================
// Custom Types
// =========================================

export interface ColorFamily {
  name: string;
  hex: string;
}

export type StringFilterKey =
  | "industries"
  | "moods"
  | "emotions"
  | "psychologies"
  | "modes"
  | "use_cases"
  | "styles"
  | "themes"
  | "seasons"
  | "eras"
  | "harmonies"
  | "temperatures"
  | "tones"
  | "brightness_levels"
  | "saturation_levels"
  | "contrast_levels";

export type PaletteFilters = Record<StringFilterKey, string[]> & {
  color_families: ColorFamily[];
};

// =========================================
// Application Types
// =========================================

export type PaletteIdentitySummary = Pick<
  PaletteIdentity,
  | "name"
  | "slug"
  | "short_description"
  | "long_description"
  | "tagline"
  | "best_for"
>;

export type PaletteColorSummary = Pick<
  PaletteColor,
  "id" | "hex" | "name" | "role" | "position"
>;

export type PaletteActionData = {
  id: number;
  identity: PaletteIdentitySummary | null;
  colors: PaletteColorSummary[];
  inspiration_sources: string | null;
};

export type PaletteCardData = Pick<
  Tables["palettes"]["Row"],
  "id" | "created_at" | "creation_method" | "inspiration_sources"
> & {
  identity: PaletteIdentitySummary | null;
  colors: PaletteColorSummary[];
};

export type PaletteDetailIdentity = PaletteIdentitySummary &
  Pick<PaletteIdentity, "story" | "author">;

export type PaletteDetailData = Pick<
  Tables["palettes"]["Row"],
  "id" | "is_free" | "creation_method" | "inspiration_sources"
> & {
  identity: Omit<PaletteDetailIdentity, "story"> | null;
  colors: PaletteColorSummary[];
};

export type PaletteDetailServerData = Pick<
  Tables["palettes"]["Row"],
  "id" | "is_free" | "creation_method" | "inspiration_sources" | "filters"
> & {
  identity: PaletteDetailIdentity | null;
  colors: PaletteColorSummary[];
};

export type VisualizerPaletteIdentity = Pick<PaletteIdentity, "slug" | "name">;

export type VisualizerPalette = {
  id: number;
  identity: VisualizerPaletteIdentity | null;
  colors: Pick<PaletteColor, "id" | "hex" | "name">[];
};

// =========================================
// Download Types
// =========================================

export type DownloadablePalette = Pick<Tables["palettes"]["Row"], "id"> & {
  identity: Pick<PaletteIdentity, "name" | "tagline"> | null;
  colors: Pick<PaletteColor, "position" | "hex">[];
};
