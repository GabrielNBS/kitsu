import { AnimeRepository } from "../../ports/anime.repository";

export async function searchAnime(
  repo: AnimeRepository,
  query: string,
  page: number = 1,
  limit: number = 12
) {
  if (!query.trim()) return [];
  return repo.search({ q: query, page, limit, sfw: true });
}
