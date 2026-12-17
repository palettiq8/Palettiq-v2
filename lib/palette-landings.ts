import COLOR_FAMILIES from "@/lib/filters/color_families";
import HARMONIES from "@/lib/filters/harmonies";
import INDUSTRIES from "@/lib/filters/industries";
import MODES from "@/lib/filters/modes";
import MOODS from "@/lib/filters/moods";
import STYLES from "@/lib/filters/styles";
import TEMPERATURES from "@/lib/filters/temperatures";
import USE_CASES from "@/lib/filters/use_cases";
import type { PaletteFilterKey } from "@/store/usePalettesExploreStore";

export type PaletteLandingCategoryKey =
  | "color"
  | "harmony"
  | "mood"
  | "style"
  | "temperature"
  | "industry"
  | "use-case"
  | "mode";

interface PaletteLandingCategoryDefinition {
  label: string;
  filterKey: PaletteFilterKey;
  sourceValues: readonly string[];
  selectedValues: readonly string[];
}

const COLOR_FAMILY_NAMES = COLOR_FAMILIES.map((family) => family.name);

const PALETTE_LANDING_CATEGORIES: Record<
  PaletteLandingCategoryKey,
  PaletteLandingCategoryDefinition
> = {
  color: {
    label: "Color",
    filterKey: "color_families",
    sourceValues: COLOR_FAMILY_NAMES,
    selectedValues: [
      "Black",
      "White",
      "Gray",
      "Red",
      "Orange",
      "Yellow",
      "Lime",
      "Green",
      "Cyan",
      "Blue",
      "Indigo",
      "Violet",
      "Purple",
      "Pink",
      "Brown",
    ],
  },
  harmony: {
    label: "Harmony",
    filterKey: "harmonies",
    sourceValues: HARMONIES,
    selectedValues: [
      "Monochromatic",
      "Analogous",
      "Complementary",
      "Split Complementary",
      "Triadic",
      "Achromatic",
    ],
  },
  mood: {
    label: "Mood",
    filterKey: "moods",
    sourceValues: MOODS,
    selectedValues: [
      "Calm",
      "Peaceful",
      "Cozy",
      "Cheerful",
      "Playful",
      "Elegant",
      "Romantic",
      "Moody",
    ],
  },
  style: {
    label: "Style",
    filterKey: "styles",
    sourceValues: STYLES,
    selectedValues: [
      "Minimalist",
      "Modern",
      "Contemporary",
      "Vintage",
      "Retro",
      "Mid-century",
      "Art Deco",
      "Scandinavian",
      "Japandi",
      "Luxury",
    ],
  },
  temperature: {
    label: "Temperature",
    filterKey: "temperatures",
    sourceValues: TEMPERATURES,
    selectedValues: ["Warm", "Cool", "Neutral"],
  },
  industry: {
    label: "Industry",
    filterKey: "industries",
    sourceValues: INDUSTRIES,
    selectedValues: [
      "Technology",
      "SaaS",
      "Fintech",
      "Healthcare",
      "Beauty",
      "Fashion",
      "Luxury",
      "Real Estate",
      "Food and Beverage",
      "Restaurant",
      "Education",
      "Gaming",
    ],
  },
  "use-case": {
    label: "Use case",
    filterKey: "use_cases",
    sourceValues: USE_CASES,
    selectedValues: [
      "Website",
      "Landing Page",
      "Web App",
      "Mobile App",
      "Dashboard",
      "E-commerce Store",
      "Branding",
      "Data Visualization",
    ],
  },
  mode: {
    label: "Mode",
    filterKey: "modes",
    sourceValues: MODES,
    selectedValues: ["Light", "Dark"],
  },
};

const PALETTE_LANDING_CATEGORY_KEYS = Object.keys(
  PALETTE_LANDING_CATEGORIES,
) as PaletteLandingCategoryKey[];

export type PaletteLandingKind = "primary" | "secondary";

export interface PaletteLandingSelection {
  category: PaletteLandingCategoryKey;
  categoryLabel: string;
  filterKey: PaletteFilterKey;
  value: string;
  slug: string;
}

export interface PaletteLandingConfig {
  path: string;
  segments: readonly string[];
  kind: PaletteLandingKind;
  selections: readonly PaletteLandingSelection[];
}

interface SecondaryLandingGroup {
  first: PaletteLandingCategoryKey;
  second: PaletteLandingCategoryKey;
  pairs: readonly (readonly [string, string])[];
}

const SECONDARY_LANDING_GROUPS: readonly SecondaryLandingGroup[] = [
  {
    first: "color",
    second: "mood",
    pairs: [
      ["Blue", "Calm"],
      ["Green", "Peaceful"],
      ["Yellow", "Cheerful"],
      ["Pink", "Romantic"],
      ["Red", "Playful"],
      ["Blue", "Elegant"],
      ["Purple", "Moody"],
      ["Orange", "Cozy"],
    ],
  },
  {
    first: "color",
    second: "style",
    pairs: [
      ["Black", "Minimalist"],
      ["Blue", "Modern"],
      ["Brown", "Vintage"],
      ["Red", "Retro"],
      ["Green", "Scandinavian"],
      ["Pink", "Art Deco"],
    ],
  },
  {
    first: "color",
    second: "industry",
    pairs: [
      ["Blue", "Technology"],
      ["Blue", "Healthcare"],
      ["Green", "Environment"],
      ["Red", "Food and Beverage"],
      ["Purple", "Beauty"],
    ],
  },
  {
    first: "color",
    second: "use-case",
    pairs: [
      ["Blue", "Dashboard"],
      ["Blue", "Website"],
      ["Purple", "Mobile App"],
      ["Orange", "E-commerce Store"],
      ["Black", "Branding"],
    ],
  },
  {
    first: "harmony",
    second: "style",
    pairs: [
      ["Monochromatic", "Minimalist"],
      ["Analogous", "Modern"],
      ["Complementary", "Retro"],
    ],
  },
];

export function toPaletteLandingSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function assertCategorySelections(
  categoryKey: PaletteLandingCategoryKey,
  category: PaletteLandingCategoryDefinition,
) {
  const missingValues = category.selectedValues.filter(
    (value) => !category.sourceValues.includes(value),
  );

  if (missingValues.length > 0) {
    throw new Error(
      `Invalid ${category.label} palette landing values: ${missingValues.join(", ")}.`,
    );
  }

  const slugs = new Set<string>();

  for (const value of category.selectedValues) {
    const slug = toPaletteLandingSlug(value);

    if (!slug) {
      throw new Error(`Unable to create a slug for ${category.label}: ${value}.`);
    }

    if (slugs.has(slug)) {
      throw new Error(`Duplicate ${category.label} palette landing slug: ${slug}.`);
    }

    slugs.add(slug);
  }
}

for (const categoryKey of PALETTE_LANDING_CATEGORY_KEYS) {
  assertCategorySelections(
    categoryKey,
    PALETTE_LANDING_CATEGORIES[categoryKey],
  );
}

function createSelection(
  categoryKey: PaletteLandingCategoryKey,
  value: string,
): PaletteLandingSelection {
  const category = PALETTE_LANDING_CATEGORIES[categoryKey];

  if (!category.sourceValues.includes(value)) {
    throw new Error(
      `The ${category.label} value "${value}" does not exist in lib/filters.`,
    );
  }

  return {
    category: categoryKey,
    categoryLabel: category.label,
    filterKey: category.filterKey,
    value,
    slug: toPaletteLandingSlug(value),
  };
}

function createPrimaryLanding(
  categoryKey: PaletteLandingCategoryKey,
  value: string,
): PaletteLandingConfig {
  const selection = createSelection(categoryKey, value);
  const segments = [categoryKey, selection.slug];

  return {
    path: `/palettes/${segments.join("/")}`,
    segments,
    kind: "primary",
    selections: [selection],
  };
}

function createSecondaryLanding(
  firstCategory: PaletteLandingCategoryKey,
  firstValue: string,
  secondCategory: PaletteLandingCategoryKey,
  secondValue: string,
): PaletteLandingConfig {
  const firstSelection = createSelection(firstCategory, firstValue);
  const secondSelection = createSelection(secondCategory, secondValue);
  const segments = [
    firstCategory,
    firstSelection.slug,
    secondCategory,
    secondSelection.slug,
  ];

  return {
    path: `/palettes/${segments.join("/")}`,
    segments,
    kind: "secondary",
    selections: [firstSelection, secondSelection],
  };
}

const PRIMARY_LANDINGS = PALETTE_LANDING_CATEGORY_KEYS.flatMap((categoryKey) =>
  PALETTE_LANDING_CATEGORIES[categoryKey].selectedValues.map((value) =>
    createPrimaryLanding(categoryKey, value),
  ),
);

const SECONDARY_LANDINGS = SECONDARY_LANDING_GROUPS.flatMap((group) =>
  group.pairs.map(([firstValue, secondValue]) =>
    createSecondaryLanding(
      group.first,
      firstValue,
      group.second,
      secondValue,
    ),
  ),
);

export const PALETTE_LANDING_PAGES: readonly PaletteLandingConfig[] = [
  ...PRIMARY_LANDINGS,
  ...SECONDARY_LANDINGS,
];

const LANDING_PAGE_PATHS = new Set(
  PALETTE_LANDING_PAGES.map((landing) => landing.path),
);

if (
  PRIMARY_LANDINGS.length !== 64 ||
  SECONDARY_LANDINGS.length !== 27 ||
  PALETTE_LANDING_PAGES.length !== 91 ||
  LANDING_PAGE_PATHS.size !== PALETTE_LANDING_PAGES.length
) {
  throw new Error("Palette landing page configuration is incomplete or duplicated.");
}

const LANDING_PAGES_BY_PATH = new Map(
  PALETTE_LANDING_PAGES.map((landing) => [landing.path, landing]),
);

const PRIMARY_LANDINGS_BY_SELECTION = new Map(
  PRIMARY_LANDINGS.map((landing) => [
    `${landing.selections[0].category}:${landing.selections[0].value}`,
    landing,
  ]),
);

function normalizePathname(pathname: string): string {
  const path = pathname.split(/[?#]/, 1)[0].replace(/\/+$/, "");

  return path || "/";
}

export function getAllPaletteLandings(): readonly PaletteLandingConfig[] {
  return PALETTE_LANDING_PAGES;
}

export function getPaletteLandingByPath(
  pathname: string,
): PaletteLandingConfig | null {
  return LANDING_PAGES_BY_PATH.get(normalizePathname(pathname)) ?? null;
}

export function isPaletteLandingPath(pathname: string): boolean {
  return getPaletteLandingByPath(pathname) !== null;
}

const PALETTE_LANDING_CATEGORY_NAMESPACE = new Set<string>(
  PALETTE_LANDING_CATEGORY_KEYS,
);

export function isPaletteLandingCategoryPath(pathname: string): boolean {
  const segments = normalizePathname(pathname).split("/").filter(Boolean);

  return (
    segments[0] === "palettes" &&
    segments.length > 1 &&
    PALETTE_LANDING_CATEGORY_NAMESPACE.has(segments[1])
  );
}

export function getPaletteLandingBySegments(
  segments: readonly string[],
): PaletteLandingConfig | null {
  return getPaletteLandingByPath(`/palettes/${segments.join("/")}`);
}

export function getPaletteLandingsForRoute(
  firstCategory: PaletteLandingCategoryKey,
  secondCategory?: PaletteLandingCategoryKey,
): PaletteLandingConfig[] {
  return PALETTE_LANDING_PAGES.filter((landing) => {
    const firstSelection = landing.selections[0];

    if (!secondCategory) {
      return (
        landing.kind === "primary" &&
        firstSelection.category === firstCategory
      );
    }

    const secondSelection = landing.selections[1];

    return (
      landing.kind === "secondary" &&
      firstSelection.category === firstCategory &&
      secondSelection?.category === secondCategory
    );
  });
}

export function getPrimaryLandingForSelection(
  selection: PaletteLandingSelection,
): PaletteLandingConfig | null {
  return (
    PRIMARY_LANDINGS_BY_SELECTION.get(
      `${selection.category}:${selection.value}`,
    ) ?? null
  );
}

export function getPaletteLandingParent(
  landing: PaletteLandingConfig,
): PaletteLandingConfig | null {
  for (const selection of landing.selections) {
    const parent = getPrimaryLandingForSelection(selection);

    if (parent && parent.path !== landing.path) {
      return parent;
    }
  }

  return null;
}

function uniqueLandings(
  landings: readonly PaletteLandingConfig[],
): PaletteLandingConfig[] {
  const seen = new Set<string>();

  return landings.filter((landing) => {
    if (seen.has(landing.path)) return false;

    seen.add(landing.path);
    return true;
  });
}

export function getRelatedPaletteLandings(
  landing: PaletteLandingConfig,
): PaletteLandingConfig[] {
  if (landing.kind === "secondary") {
    return uniqueLandings(
      landing.selections
        .map((selection) => getPrimaryLandingForSelection(selection))
        .filter(
          (related): related is PaletteLandingConfig => related !== null,
        ),
    );
  }

  const selection = landing.selections[0];
  const matchingCombinations = PALETTE_LANDING_PAGES.filter(
    (candidate) =>
      candidate.kind === "secondary" &&
      candidate.selections.some(
        (candidateSelection) =>
          candidateSelection.category === selection.category &&
          candidateSelection.value === selection.value,
      ),
  );

  if (matchingCombinations.length > 0) {
    return matchingCombinations.slice(0, 8);
  }

  return PALETTE_LANDING_PAGES.filter(
    (candidate) =>
      candidate.kind === "primary" &&
      candidate.path !== landing.path &&
      candidate.selections[0].category === selection.category,
  ).slice(0, 4);
}
