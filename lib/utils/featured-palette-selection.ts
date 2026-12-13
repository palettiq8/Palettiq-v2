export type FeaturedPaletteCandidate = {
  id: number;
  name: string;
  slug: string;
  colors: Array<{ hex: string | null }>;
};

const COLOR_BUCKETS = [
  "red",
  "orange",
  "yellow",
  "green",
  "teal",
  "blue",
  "violet",
  "pink",
] as const;

type ColorBucket = (typeof COLOR_BUCKETS)[number] | "neutral";

export function getUtcDateKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function hashString(value: string) {
  let hash = 2166136261;

  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}

function createRandom(seed: number) {
  let state = seed >>> 0;

  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: readonly T[], random: () => number) {
  const result = [...items];

  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }

  return result;
}

function getHueBucket(hue: number): ColorBucket {
  if (hue < 15 || hue >= 345) return "red";
  if (hue < 45) return "orange";
  if (hue < 70) return "yellow";
  if (hue < 155) return "green";
  if (hue < 190) return "teal";
  if (hue < 250) return "blue";
  if (hue < 290) return "violet";
  return "pink";
}

function hexToHsl(hex: string) {
  const value = hex.replace("#", "");

  if (!/^[0-9a-f]{6}$/i.test(value)) {
    return null;
  }

  const [red, green, blue] = [0, 2, 4].map(
    (offset) => parseInt(value.slice(offset, offset + 2), 16) / 255,
  );
  const maximum = Math.max(red, green, blue);
  const minimum = Math.min(red, green, blue);
  const delta = maximum - minimum;
  const lightness = (maximum + minimum) / 2;
  let hue = 0;

  if (delta !== 0) {
    if (maximum === red) {
      hue = ((green - blue) / delta) % 6;
    } else if (maximum === green) {
      hue = (blue - red) / delta + 2;
    } else {
      hue = (red - green) / delta + 4;
    }

    hue *= 60;
    if (hue < 0) hue += 360;
  }

  const saturation =
    delta === 0 ? 0 : delta / (1 - Math.abs(2 * lightness - 1));

  return { hue, saturation, lightness };
}

function getPaletteBucket(palette: FeaturedPaletteCandidate): ColorBucket {
  const candidates = palette.colors
    .map((color) => (color.hex ? hexToHsl(color.hex) : null))
    .filter(
      (color): color is { hue: number; saturation: number; lightness: number } =>
        Boolean(color),
    )
    .filter(
      (color) =>
        color.saturation >= 0.12 &&
        color.lightness >= 0.08 &&
        color.lightness <= 0.92,
    );

  if (candidates.length === 0) {
    return "neutral";
  }

  const strongest = candidates.reduce((best, color) => {
    const score =
      color.saturation * (1 - Math.abs(color.lightness - 0.5));
    const bestScore =
      best.saturation * (1 - Math.abs(best.lightness - 0.5));

    return score > bestScore ? color : best;
  });

  return getHueBucket(strongest.hue);
}

export function selectDailyFeaturedPalettes(
  candidates: readonly FeaturedPaletteCandidate[],
  dateKey: string,
  limit = 6,
) {
  const uniqueCandidates = Array.from(
    new Map(candidates.map((palette) => [palette.id, palette])).values(),
  ).sort((first, second) => first.id - second.id);

  if (uniqueCandidates.length <= limit) {
    return uniqueCandidates;
  }

  const random = createRandom(hashString(dateKey));
  const buckets = new Map<ColorBucket, FeaturedPaletteCandidate[]>();

  for (const palette of uniqueCandidates) {
    const bucket = getPaletteBucket(palette);
    const group = buckets.get(bucket);

    if (group) {
      group.push(palette);
    } else {
      buckets.set(bucket, [palette]);
    }
  }

  const chromaticBuckets = shuffle(
    COLOR_BUCKETS.filter((bucket) => buckets.has(bucket)),
    random,
  );
  const selected: FeaturedPaletteCandidate[] = [];
  const selectedIds = new Set<number>();

  for (const bucket of chromaticBuckets) {
    if (selected.length >= limit) break;
    const [pick] = shuffle(buckets.get(bucket) ?? [], random);
    if (pick && !selectedIds.has(pick.id)) {
      selected.push(pick);
      selectedIds.add(pick.id);
    }
  }

  if (selected.length < limit && buckets.has("neutral")) {
    const [pick] = shuffle(buckets.get("neutral") ?? [], random);
    if (pick && !selectedIds.has(pick.id)) {
      selected.push(pick);
      selectedIds.add(pick.id);
    }
  }

  if (selected.length < limit) {
    const remaining = shuffle(
      uniqueCandidates.filter((palette) => !selectedIds.has(palette.id)),
      random,
    );

    for (const palette of remaining) {
      if (selected.length >= limit) break;
      selected.push(palette);
      selectedIds.add(palette.id);
    }
  }

  return selected.slice(0, limit);
}
