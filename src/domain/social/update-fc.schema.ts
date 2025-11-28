import { z } from "zod";
import { FriendsChatSchema } from "./friends-chat.schema";

export const UpdateFCSchema = z.object({
  ownerDisplayName: z.string(),
  chat: FriendsChatSchema,
});

export type UpdateFC = z.infer<typeof UpdateFCSchema>;
