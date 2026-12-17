const CANONICAL_PALETTE_ID_PATTERN = /^[1-9]\d*$/;

export interface ParsedPaletteParam {
  id: number;
  slug: string;
}

export function parsePaletteParam(value: string): ParsedPaletteParam | null {
  const separatorIndex = value.indexOf("-");

  if (separatorIndex === -1) return null;

  const idSegment = value.slice(0, separatorIndex);
  const slug = value.slice(separatorIndex + 1);

  if (!CANONICAL_PALETTE_ID_PATTERN.test(idSegment) || !slug) return null;

  const id = Number(idSegment);

  if (!Number.isSafeInteger(id)) return null;

  return { id, slug };
}

export function getPaletteHref(id: number, slug: string) {
  return `/palettes/${id}-${slug}`;
}

export function getPaletteVisualizeHref(id: number, slug: string) {
  return `/palettes/${id}-${slug}/visualize`;
}

export function isPaletteVisualizerPath(pathname: string) {
  return /\/palettes\/[^/]+\/visualize\/?$/.test(pathname);
}
