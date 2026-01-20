import { Anime, Character } from "./anime.types";
import { z } from "zod";
import { JikanAnimeSchema, JikanCharacterSchema } from "./anime.schemas";

type JikanAnime = z.infer<typeof JikanAnimeSchema>;
type JikanCharacter = z.infer<typeof JikanCharacterSchema>;

export function mapJikanAnimeToAnime(item: JikanAnime): Anime {
  return {
    id: item.mal_id,
    title: item.title || "Unknown Title",
    titleEnglish: item.title_english,
    imageUrl: item.images.jpg.large_image_url || item.images.jpg.image_url || "",
    synopsis: item.synopsis,
    score: item.score,
    year: item.year,
    status: item.status,
    rating: item.rating,
    genres: item.genres.map((g) => ({ id: g.mal_id, name: g.name })),
  };
}

export function mapJikanCharacterToCharacter(item: JikanCharacter): Character {
  return {
    id: item.character.mal_id,
    name: item.character.name,
    imageUrl:
      item.character.images?.jpg.image_url ||
      "",
    role: item.role,
  };
}
