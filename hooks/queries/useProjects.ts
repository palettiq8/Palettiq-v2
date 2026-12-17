import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useQueryUserId } from "@/components/providers/QueryAuthContext";
import { projectsQueryKey } from "@/lib/query-keys";
import {
  createProjectAction,
  updateProjectAction,
} from "@/app/actions/projects";
import { deleteProject, fetchProjects } from "@/lib/queries/projects";

interface CreateProjectInput {
  name: string;
  description?: string;
}

interface UpdateProjectInput extends CreateProjectInput {
  projectId: number;
}

export class ProjectActionError extends Error {}

async function runProjectAction(
  action: () => Promise<
    { success: true } | { success: false; error: string }
  >,
  fallback: string,
) {
  let result: { success: true } | { success: false; error: string };

  try {
    result = await action();
  } catch {
    throw new ProjectActionError(fallback);
  }

  if (!result.success) {
    throw new ProjectActionError(result.error);
  }
}

export function useProjects(search = "", enabled = true) {
  const queryUserId = useQueryUserId();
  const userId = typeof queryUserId === "string" ? queryUserId : null;
  const normalizedSearch = search.trim();

  return useQuery({
    queryKey: [...projectsQueryKey(userId), normalizedSearch],
    queryFn: () => {
      if (!userId) {
        throw new Error("Unable to verify your session. Please try again.");
      }

      return fetchProjects({ search: normalizedSearch }, userId);
    },
    enabled: enabled && userId !== null,
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();
  const queryUserId = useQueryUserId();
  const userId = typeof queryUserId === "string" ? queryUserId : null;
  const projectsKey = projectsQueryKey(userId);

  return useMutation({
    mutationFn: (input: CreateProjectInput) =>
      runProjectAction(
        () => createProjectAction(input),
        "Unable to create project. Please try again.",
      ),

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: projectsKey,
      });
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();
  const queryUserId = useQueryUserId();
  const userId = typeof queryUserId === "string" ? queryUserId : null;
  const projectsKey = projectsQueryKey(userId);

  return useMutation({
    mutationFn: deleteProject,

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: projectsKey,
      });
    },
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();
  const queryUserId = useQueryUserId();
  const userId = typeof queryUserId === "string" ? queryUserId : null;
  const projectsKey = projectsQueryKey(userId);

  return useMutation({
    mutationFn: (input: UpdateProjectInput) =>
      runProjectAction(
        () => updateProjectAction(input),
        "Unable to update project. Please try again.",
      ),

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: projectsKey,
      });
    },
  });
}
