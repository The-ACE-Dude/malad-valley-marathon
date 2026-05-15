import { createActor } from "@/backend";
import type { AddSlideArgs, UpdateSlideArgs } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useAdminSlides() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["admin-slides"],
    queryFn: () => actor!.adminGetAllSlides(),
    enabled: !!actor && !isFetching,
  });
}

export function useAdminAddSlide() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (args: AddSlideArgs) => actor!.adminAddSlide(args),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-slides"] });
      queryClient.invalidateQueries({ queryKey: ["slides"] });
    },
  });
}

export function useAdminRemoveSlide() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.adminRemoveSlide(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-slides"] });
      queryClient.invalidateQueries({ queryKey: ["slides"] });
    },
  });
}

export function useAdminUpdateSlide() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (args: UpdateSlideArgs) => actor!.adminUpdateSlide(args),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-slides"] });
      queryClient.invalidateQueries({ queryKey: ["slides"] });
    },
  });
}

export function useAdminReorderSlides() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (orderedIds: bigint[]) => actor!.adminReorderSlides(orderedIds),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-slides"] });
      queryClient.invalidateQueries({ queryKey: ["slides"] });
    },
  });
}
