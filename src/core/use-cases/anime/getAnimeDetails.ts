import { AnimeRepository } from "../../ports/anime.repository";

export async function getAnimeDetails(repo: AnimeRepository, id: number) {
  return repo.getById(id);
}
