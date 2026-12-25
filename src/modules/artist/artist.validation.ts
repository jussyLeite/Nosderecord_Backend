import { z } from "zod";

export const createArtistSchema =
  z.object({
    stageName: z
      .string()
      .min(2),

    bio: z
      .string()
      .optional(),

    facebook: z
      .string()
      .optional(),

    instagram: z
      .string()
      .optional(),

    youtube: z
      .string()
      .optional(),
  });

export type CreateArtistDto =
  z.infer<
    typeof createArtistSchema
  >;