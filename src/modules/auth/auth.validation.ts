import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(3),
  email: z.email(),
  password: z.string().min(6),
  role: z.enum([
    "ADMIN",
    "SINGER",
    "LISTENER",
  ]),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
});

export type RegisterDto =
  z.infer<typeof registerSchema>;

export type LoginDto =
  z.infer<typeof loginSchema>;