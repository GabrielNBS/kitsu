import { Anime, Character } from "../domain/anime/anime.types";

export interface AnimeRepository {
  getTop(params: { page: number; limit: number; sfw: boolean }): Promise<Anime[]>;
  search(params: { q: string; page: number; limit: number; sfw: boolean }): Promise<Anime[]>;
  getById(id: number): Promise<Anime>;
  getCharacters(id: number): Promise<Character[]>;
  getRandom?(): Promise<Anime>;
}
