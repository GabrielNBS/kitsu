import { AnimeRepository } from "../../ports/anime.repository";

export async function getAnimeCharacters(repo: AnimeRepository, id: number) {
  return repo.getCharacters(id);
}
