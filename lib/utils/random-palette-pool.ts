export const MAX_RANDOM_PALETTE_POOL_SIZE = 20;

export interface RandomPalettePoolInput {
  limit: number;
  excludePaletteId: number | null;
}

export function parseRandomPalettePoolInput(
  limit: unknown,
  excludePaletteId: unknown,
): RandomPalettePoolInput | null {
  if (
    typeof limit !== "number" ||
    !Number.isFinite(limit) ||
    !Number.isSafeInteger(limit) ||
    limit <= 0
  ) {
    return null;
  }

  if (excludePaletteId !== undefined && excludePaletteId !== null) {
    if (
      typeof excludePaletteId !== "number" ||
      !Number.isFinite(excludePaletteId) ||
      !Number.isSafeInteger(excludePaletteId) ||
      excludePaletteId <= 0
    ) {
      return null;
    }
  }

  return {
    limit: Math.min(limit, MAX_RANDOM_PALETTE_POOL_SIZE),
    excludePaletteId:
      typeof excludePaletteId === "number" ? excludePaletteId : null,
  };
}
