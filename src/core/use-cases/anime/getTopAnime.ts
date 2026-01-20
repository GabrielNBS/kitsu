import { AnimeRepository } from "../../ports/anime.repository";

export async function getTopAnime(repo: AnimeRepository, page: number = 1, limit: number = 12) {
  return repo.getTop({ page, limit, sfw: true });
}
