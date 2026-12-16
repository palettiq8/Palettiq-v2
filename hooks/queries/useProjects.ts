import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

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
  const normalizedSearch = search.trim();

  return useQuery({
    queryKey: ["projects", normalizedSearch],
    queryFn: () => fetchProjects({ search: normalizedSearch }),
    enabled,
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateProjectInput) =>
      runProjectAction(
        () => createProjectAction(input),
        "Unable to create project. Please try again.",
      ),

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["projects"],
      });
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProject,

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["projects"],
      });
    },
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateProjectInput) =>
      runProjectAction(
        () => updateProjectAction(input),
        "Unable to update project. Please try again.",
      ),

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["projects"],
      });
    },
  });
}
