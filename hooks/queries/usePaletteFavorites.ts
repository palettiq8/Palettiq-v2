import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useQueryUserId } from "@/components/providers/QueryAuthContext";
import {
  favoritePaletteQueryKey,
  favoritePalettesQueryKey,
  recentFavoritePalettesQueryKey,
} from "@/lib/query-keys";
import {
  fetchFavoritePaletteIds,
  fetchFavoritePalettes,
  fetchRecentFavoritePalettes,
  setPaletteFavorite,
} from "@/lib/queries/palette-favorites";

export function useFavoritePalettes() {
  const queryUserId = useQueryUserId();
  const userId = typeof queryUserId === "string" ? queryUserId : null;

  return useQuery({
    queryKey: favoritePaletteQueryKey(userId),
    queryFn: () => {
      if (!userId) {
        throw new Error("Unable to verify your session. Please try again.");
      }

      return fetchFavoritePaletteIds(userId);
    },
    enabled: userId !== null,
    staleTime: 5 * 60 * 1000,
  });
}

export function usePaginatedFavoritePalettes(page: number, pageSize: number) {
  const queryUserId = useQueryUserId();
  const userId = typeof queryUserId === "string" ? queryUserId : null;

  return useQuery({
    queryKey: [...favoritePalettesQueryKey(userId), page, pageSize],
    queryFn: () => {
      if (!userId) {
        throw new Error("Unable to verify your session. Please try again.");
      }

      return fetchFavoritePalettes({ page, pageSize }, userId);
    },
    enabled: userId !== null,
    staleTime: 5 * 60 * 1000,
  });
}

export function useRecentFavoritePalettes() {
  const queryUserId = useQueryUserId();
  const userId = typeof queryUserId === "string" ? queryUserId : null;

  return useQuery({
    queryKey: recentFavoritePalettesQueryKey(userId),
    queryFn: () => {
      if (!userId) {
        throw new Error("Unable to verify your session. Please try again.");
      }

      return fetchRecentFavoritePalettes(userId);
    },
    enabled: userId !== null,
    staleTime: 5 * 60 * 1000,
  });
}

export function useSetPaletteFavorite() {
  const queryClient = useQueryClient();
  const queryUserId = useQueryUserId();
  const userId = typeof queryUserId === "string" ? queryUserId : null;
  const favoriteIdsKey = favoritePaletteQueryKey(userId);
  const favoriteListsKey = favoritePalettesQueryKey(userId);
  const recentFavoritesKey = recentFavoritePalettesQueryKey(userId);

  return useMutation({
    mutationFn: setPaletteFavorite,

    onMutate: async ({ paletteId, isFavorite }) => {
      await queryClient.cancelQueries({ queryKey: favoriteIdsKey });

      const previousIds = queryClient.getQueryData<number[]>(favoriteIdsKey);

      queryClient.setQueryData<number[]>(favoriteIdsKey, (oldIds = []) => {
        if (isFavorite) {
          return oldIds.includes(paletteId) ? oldIds : [...oldIds, paletteId];
        }

        return oldIds.filter((id) => id !== paletteId);
      });

      return {
        previousIds,
        favoriteIdsKey,
        favoriteListsKey,
        recentFavoritesKey,
      };
    },

    onError: (_error, _variables, context) => {
      if (!context) return;

      const existingQuery = queryClient
        .getQueryCache()
        .find({ queryKey: context.favoriteIdsKey, exact: true });

      if (!existingQuery) return;

      if (context.previousIds !== undefined) {
        queryClient.setQueryData(
          context.favoriteIdsKey,
          context.previousIds,
        );
      } else {
        queryClient.removeQueries({
          queryKey: context.favoriteIdsKey,
          exact: true,
        });
      }
    },

    onSuccess: (_data, variables, context) => {
      if (!context) return;

      const invalidations = [
        queryClient.invalidateQueries({
          queryKey: context.recentFavoritesKey,
        }),
        queryClient.invalidateQueries({
          queryKey: context.favoriteListsKey,
        }),
      ];

      if (variables.isFavorite) {
        invalidations.push(
          queryClient.invalidateQueries({
            queryKey: ["palettes"],
          }),
        );
      }

      return Promise.all(invalidations);
    },
  });
}
