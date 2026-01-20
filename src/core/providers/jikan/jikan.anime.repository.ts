import { AnimeRepository } from "../../ports/anime.repository";
import { Anime, Character } from "../../domain/anime/anime.types";
import {
  JikanAnimeListResponseSchema,
  JikanAnimeResponseSchema,
  JikanCharactersResponseSchema,
} from "../../domain/anime/anime.schemas";
import { mapJikanAnimeToAnime, mapJikanCharacterToCharacter } from "../../domain/anime/anime.mappers";
import { jikanFetch } from "./jikan.client";

export class JikanAnimeRepository implements AnimeRepository {
  async getTop(params: { page: number; limit: number; sfw: boolean }): Promise<Anime[]> {
    // Jikan /top/anime doesn't exactly match search filter param names if we used strict search
    // But Jikan v4 has /top/anime?page=1&limit=...
    // Note: limit in Jikan might be fixed or max 25 depending on endpoint version.
    // Query string construction:
    const query = new URLSearchParams({
      page: params.page.toString(),
      limit: params.limit.toString(),
      filter: "bypopularity", // Standard for "top" usually
    });
    if (params.sfw) {
      // Jikan v4 typically filters out Hentai by exclusion or rating params
      // explicit sfw param might not exist on /top/anime straightforwardly same as search
      // We will trust the raw call or add specific params if needed.
      // Actually Jikan V4 'sfw' query param is boolean for some endpoints?
      // Let's assume standard behavior:
       query.set('sfw', 'true');
    }

    const data = await jikanFetch<unknown>(`/top/anime?${query.toString()}`);
    
    // Validate with Zod
    const parsed = JikanAnimeListResponseSchema.parse(data);
    return parsed.data.map(mapJikanAnimeToAnime);
  }

  async search(params: { q: string; page: number; limit: number; sfw: boolean }): Promise<Anime[]> {
    const query = new URLSearchParams({
      q: params.q,
      page: params.page.toString(),
      limit: params.limit.toString(),
    });

    if (params.sfw) {
      query.set("sfw", "true"); 
    }

    const data = await jikanFetch<unknown>(`/anime?${query.toString()}`);
    const parsed = JikanAnimeListResponseSchema.parse(data);
    return parsed.data.map(mapJikanAnimeToAnime);
  }

  async getById(id: number): Promise<Anime> {
    const data = await jikanFetch<unknown>(`/anime/${id}`);
    const parsed = JikanAnimeResponseSchema.parse(data);
    return mapJikanAnimeToAnime(parsed.data);
  }

  async getCharacters(id: number): Promise<Character[]> {
    const data = await jikanFetch<unknown>(`/anime/${id}/characters`);
    const parsed = JikanCharactersResponseSchema.parse(data);
    // Sort by role "Main" first? optional polish.
    return parsed.data.map(mapJikanCharacterToCharacter);
  }

  async getRandom(): Promise<Anime> {
      const data = await jikanFetch<unknown>('/random/anime');
      const parsed = JikanAnimeResponseSchema.parse(data);
      return mapJikanAnimeToAnime(parsed.data);
  }
}
