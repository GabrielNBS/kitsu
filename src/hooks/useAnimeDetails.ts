import { useQuery } from "@tanstack/react-query";
import { bffFetch } from "../lib/http/bffClient";
import { Anime } from "../core/domain/anime/anime.types";

export function useAnimeDetails(id: number) {
  return useQuery({
    queryKey: ["anime-details", id],
    queryFn: () => bffFetch<Anime>(`/api/anime/${id}`),
    enabled: !!id,
    staleTime: 1000 * 60 * 30, // 30 mins
  });
}
