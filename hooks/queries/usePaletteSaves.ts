import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useQueryUserId } from "@/components/providers/QueryAuthContext";
import {
  normalSavedPaletteQueryKey,
  projectPalettesQueryKey,
  recentNormalSavedPalettesQueryKey,
  savedPalettesQueryKey,
} from "@/lib/query-keys";
import {
  savePaletteToProjects,
  fetchNormalSavedPaletteIds,
  fetchNormalSavedPalettes,
  fetchRecentNormalSavedPalettes,
  setNormalPaletteSave,
  fetchProjectPalettes,
  removePaletteFromProject,
  deleteAllPalettesFromProject,
} from "@/lib/queries/palette-saves";

export function useSavePaletteToProjects() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: savePaletteToProjects,

    onSuccess: (result) => {
      if (result.addedProjectIds.length > 0) {
        return queryClient.invalidateQueries({
          queryKey: ["palettes"],
        });
      }
    },
  });
}

export function useNormalSavedPalettes() {
  const queryUserId = useQueryUserId();
  const userId = typeof queryUserId === "string" ? queryUserId : null;

  return useQuery({
    queryKey: normalSavedPaletteQueryKey(userId),
    queryFn: () => {
      if (!userId) {
        throw new Error("Unable to verify your session. Please try again.");
      }

      return fetchNormalSavedPaletteIds(userId);
    },
    enabled: userId !== null,
    staleTime: 5 * 60 * 1000,
  });
}

export function useSavedPalettes(page: number, pageSize: number) {
  const queryUserId = useQueryUserId();
  const userId = typeof queryUserId === "string" ? queryUserId : null;

  return useQuery({
    queryKey: [...savedPalettesQueryKey(userId), page, pageSize],
    queryFn: () => {
      if (!userId) {
        throw new Error("Unable to verify your session. Please try again.");
      }

      return fetchNormalSavedPalettes({ page, pageSize }, userId);
    },
    enabled: userId !== null,
    staleTime: 5 * 60 * 1000,
  });
}

export function useRecentNormalSavedPalettes() {
  const queryUserId = useQueryUserId();
  const userId = typeof queryUserId === "string" ? queryUserId : null;

  return useQuery({
    queryKey: recentNormalSavedPalettesQueryKey(userId),
    queryFn: () => {
      if (!userId) {
        throw new Error("Unable to verify your session. Please try again.");
      }

      return fetchRecentNormalSavedPalettes(userId);
    },
    enabled: userId !== null,
    staleTime: 5 * 60 * 1000,
  });
}

export function useToggleNormalPaletteSave() {
  const queryClient = useQueryClient();
  const queryUserId = useQueryUserId();
  const userId = typeof queryUserId === "string" ? queryUserId : null;
  const normalSavedIdsKey = normalSavedPaletteQueryKey(userId);
  const savedListsKey = savedPalettesQueryKey(userId);
  const recentNormalSavesKey = recentNormalSavedPalettesQueryKey(userId);

  return useMutation({
    mutationFn: setNormalPaletteSave,

    onMutate: async ({ paletteId, isSaved }) => {
      await queryClient.cancelQueries({ queryKey: normalSavedIdsKey });

      const previousIds = queryClient.getQueryData<number[]>(
        normalSavedIdsKey,
      );

      queryClient.setQueryData<number[]>(normalSavedIdsKey, (oldIds = []) => {
        if (isSaved) {
          return oldIds.includes(paletteId) ? oldIds : [...oldIds, paletteId];
        }

        return oldIds.filter((id) => id !== paletteId);
      });

      return {
        previousIds,
        normalSavedIdsKey,
        savedListsKey,
        recentNormalSavesKey,
      };
    },

    onError: (_error, _variables, context) => {
      if (!context) return;

      const existingQuery = queryClient
        .getQueryCache()
        .find({ queryKey: context.normalSavedIdsKey, exact: true });

      if (!existingQuery) return;

      if (context.previousIds !== undefined) {
        queryClient.setQueryData(
          context.normalSavedIdsKey,
          context.previousIds,
        );
      } else {
        queryClient.removeQueries({
          queryKey: context.normalSavedIdsKey,
          exact: true,
        });
      }
    },

    onSuccess: (_data, variables, context) => {
      if (!context) return;

      const invalidations = [
        queryClient.invalidateQueries({
          queryKey: context.savedListsKey,
        }),
        queryClient.invalidateQueries({
          queryKey: context.recentNormalSavesKey,
        }),
      ];

      if (variables.isSaved) {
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

export function useProjectPalettes(
  projectId: number,
  page: number,
  pageSize: number,
) {
  const queryUserId = useQueryUserId();
  const userId = typeof queryUserId === "string" ? queryUserId : null;

  return useQuery({
    queryKey: [
      ...projectPalettesQueryKey(userId),
      projectId,
      page,
      pageSize,
    ],
    queryFn: () => {
      if (!userId) {
        throw new Error("Unable to verify your session. Please try again.");
      }

      return fetchProjectPalettes({ projectId, page, pageSize }, userId);
    },
    enabled:
      Number.isInteger(projectId) && projectId > 0 && userId !== null,
    staleTime: 5 * 60 * 1000,
  });
}

export function useRemovePaletteFromProject() {
  const queryClient = useQueryClient();
  const queryUserId = useQueryUserId();
  const userId = typeof queryUserId === "string" ? queryUserId : null;
  const projectPalettesPrefix = projectPalettesQueryKey(userId);

  return useMutation({
    mutationFn: removePaletteFromProject,

    onSuccess: ({ projectId }) => {
      return queryClient.invalidateQueries({
        queryKey: [...projectPalettesPrefix, projectId],
      });
    },
  });
}

export function useDeleteAllPalettesFromProject() {
  const queryClient = useQueryClient();
  const queryUserId = useQueryUserId();
  const userId = typeof queryUserId === "string" ? queryUserId : null;
  const projectPalettesPrefix = projectPalettesQueryKey(userId);

  return useMutation({
    mutationFn: deleteAllPalettesFromProject,

    onSuccess: ({ projectId }) => {
      return queryClient.invalidateQueries({
        queryKey: [...projectPalettesPrefix, projectId],
      });
    },
  });
}