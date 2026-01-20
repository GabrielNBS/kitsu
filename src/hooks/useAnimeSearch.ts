import { useQuery } from "@tanstack/react-query";
import { bffFetch } from "../lib/http/bffClient";
import { Anime } from "../core/domain/anime/anime.types";

export function useAnimeSearch(query: string, page: number = 1) {
  return useQuery({
    queryKey: ["anime-search", query, page],
    queryFn: () => bffFetch<Anime[]>(`/api/anime/search?q=${query}&page=${page}`),
    enabled: !!query,
    staleTime: 1000 * 60, // 1 minute
  });
}
