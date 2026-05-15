import { createActor } from "@/backend";
import type { SlideView } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

export type { SlideView };

export function useSlideshow() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<SlideView[]>({
    queryKey: ["activeSlides"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getActiveSlides();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}
