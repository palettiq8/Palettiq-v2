import type { QueryClient } from "@tanstack/react-query";

export const USER_SCOPED_QUERY_KEY_PREFIXES = [
  "favorite-palette-ids",
  "favorite-palettes",
  "recent-favorite-palettes",
  "normal-saved-palette-ids",
  "saved-palettes",
  "recent-normal-saved-palettes",
  "project-palettes",
  "projects",
] as const;

export const favoritePaletteQueryKey = (userId: string | null) =>
  ["favorite-palette-ids", userId] as const;

export const favoritePalettesQueryKey = (userId: string | null) =>
  ["favorite-palettes", userId] as const;

export const recentFavoritePalettesQueryKey = (userId: string | null) =>
  ["recent-favorite-palettes", userId] as const;

export const normalSavedPaletteQueryKey = (userId: string | null) =>
  ["normal-saved-palette-ids", userId] as const;

export const savedPalettesQueryKey = (userId: string | null) =>
  ["saved-palettes", userId] as const;

export const recentNormalSavedPalettesQueryKey = (userId: string | null) =>
  ["recent-normal-saved-palettes", userId] as const;

export const projectPalettesQueryKey = (userId: string | null) =>
  ["project-palettes", userId] as const;

export const projectsQueryKey = (userId: string | null) =>
  ["projects", userId] as const;

export function shouldClearUserScopedQueries(
  event: string,
  previousUserId: string | null | undefined,
  nextUserId: string | null,
): boolean {
  if (event === "SIGNED_OUT") return true;

  return previousUserId !== undefined && previousUserId !== nextUserId;
}

export function clearUserScopedQueries(queryClient: QueryClient): void {
  for (const prefix of USER_SCOPED_QUERY_KEY_PREFIXES) {
    void queryClient.cancelQueries({ queryKey: [prefix] }).catch(() => {});
    queryClient.removeQueries({ queryKey: [prefix] });
  }
}
