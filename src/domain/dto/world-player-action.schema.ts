import { z } from "zod";
import { AccountSchema } from "@/domain/accounts/account.schema";
import { WorldInfoSchema } from "@/domain/worlds/world-info.schema";

export const WorldPlayerActionSchema = z.object({
  account: AccountSchema,
  world: WorldInfoSchema,
});

export type WorldPlayerAction = z.infer<typeof WorldPlayerActionSchema>;
