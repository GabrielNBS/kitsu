import { z } from "zod";

// Jikan often returns entities wrapped in { data: ... }
// We'll define the shape of the Item first.

export const JikanGenreSchema = z.object({
  mal_id: z.number(),
  name: z.string(),
  type: z.string().optional(),
  url: z.string().optional(),
});

export const JikanImageSchema = z.object({
  jpg: z.object({
    image_url: z.string().nullable().optional(),
    small_image_url: z.string().nullable().optional(),
    large_image_url: z.string().nullable().optional(),
  }),
});

export const JikanAnimeSchema = z.object({
  mal_id: z.number(),
  title: z.string().nullable().optional(),
  title_english: z.string().nullable().optional(),
  synopsis: z.string().nullable().optional(),
  score: z.number().nullable().optional(),
  year: z.number().nullable().optional(),
  status: z.string().nullable().optional(),
  rating: z.string().nullable().optional(),
  images: JikanImageSchema,
  genres: z.array(JikanGenreSchema).optional().default([]),
});

export const JikanCharacterSchema = z.object({
  character: z.object({
    mal_id: z.number(),
    name: z.string(),
    images: JikanImageSchema.optional(),
  }),
  role: z.string().optional(),
});

// Response wrappers
export const JikanAnimeResponseSchema = z.object({
  data: JikanAnimeSchema,
});

export const JikanAnimeListResponseSchema = z.object({
  data: z.array(JikanAnimeSchema),
  pagination: z.object({
    last_visible_page: z.number().optional(),
    has_next_page: z.boolean().optional(),
  }).optional(),
});

export const JikanCharactersResponseSchema = z.object({
  data: z.array(JikanCharacterSchema),
});
