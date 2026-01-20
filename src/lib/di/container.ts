import { JikanAnimeRepository } from "../../core/providers/jikan/jikan.anime.repository";
import { AnimeRepository } from "../../core/ports/anime.repository";

const jikanRepo = new JikanAnimeRepository();

export const animeRepo: AnimeRepository = jikanRepo;
