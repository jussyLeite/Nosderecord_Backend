import { z } from "zod";

export const createSongSchema =
  z.object({
    title: z.string().min(2),

    description:
      z.string().optional(),

    genre: z.enum([
      "AFRO_HOUSE",
      "KIZOMBA",
      "SEMBA",
      "GOSPEL",
      "HIP_HOP",
      "RAP",
      "RNB",
      "POP",
      "AFROBEAT",
      "OTHER",
    ]),
  });