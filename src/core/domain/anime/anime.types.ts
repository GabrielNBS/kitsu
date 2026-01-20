export type AnimeId = number;

export type Anime = {
  id: AnimeId;
  title: string;
  titleEnglish?: string | null;
  imageUrl: string;
  synopsis?: string | null;
  score?: number | null;
  year?: number | null;
  status?: string | null;
  rating?: string | null;
  genres: { id: number; name: string }[];
};

export type Character = {
  id: number;
  name: string;
  imageUrl: string;
  role?: string | null;
};
