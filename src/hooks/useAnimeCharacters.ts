import { useQuery } from "@tanstack/react-query";
import { bffFetch } from "../lib/http/bffClient";
import { Character } from "../core/domain/anime/anime.types";

export function useAnimeCharacters(id: number) {
  return useQuery({
    queryKey: ["anime-characters", id],
    queryFn: () => bffFetch<Character[]>(`/api/anime/${id}/characters`),
    enabled: !!id,
    staleTime: 1000 * 60 * 30, // 30 mins
  });
}
