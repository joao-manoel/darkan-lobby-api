// src/domain/worlds/world-info.schema.ts
import { z } from "zod";

export const WorldInfoSchema = z.object({
  number: z.number().int(), // world number
  ipAddress: z.string(), // ex: "127.0.0.1"
  port: z.number().int(), // ex: 43595
  activity: z.string(), // ex: "My Test World"
  country: z.number().int(), // ex: 1
  quickChat: z.boolean(),
  lootShare: z.boolean(),
  members: z.boolean(),
  pvp: z.boolean(),
  highlight: z.boolean(),
});

export type WorldInfo = z.infer<typeof WorldInfoSchema>;
