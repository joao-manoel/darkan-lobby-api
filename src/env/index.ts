// src/env/index.ts
import { z } from "zod";

const envSchema = z.object({
  LOBBY_PORT: z.coerce.number().default(4040),
  LOBBY_API_KEY: z
    .string()
    .min(1, "LOBBY_API_KEY é obrigatório")
    .default("TEST_API_KEY"),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
});

export const env = envSchema.parse(process.env);
