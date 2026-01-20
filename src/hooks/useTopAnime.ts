import { useQuery } from "@tanstack/react-query";
import { bffFetch } from "../lib/http/bffClient";
import { Anime } from "../core/domain/anime/anime.types";

export function useTopAnime(page: number = 1) {
  return useQuery({
    queryKey: ["top-anime", page],
    queryFn: () => bffFetch<Anime[]>(`/api/top/anime?page=${page}`),
    staleTime: 1000 * 60 * 5, // 5 minutes client cache
  });
}
