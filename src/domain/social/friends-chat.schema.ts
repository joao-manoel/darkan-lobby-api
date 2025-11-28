import { z } from "zod";

export const FriendsChatRankSchema = z.enum([
  "UNRANKED",
  "FRIEND",
  "RECRUIT",
  "CORPORAL",
  "SERGEANT",
  "LIEUTENANT",
  "CAPTAIN",
  "GENERAL",
  "OWNER",
  "JMOD",
]);

export const FriendsChatSchema = z
  .object({
    name: z.string().optional().nullable(),
    friendsChatRanks: z.record(z.string(), FriendsChatRankSchema).optional(),
    rankToEnter: FriendsChatRankSchema.optional(),
    rankToSpeak: FriendsChatRankSchema.optional(),
    rankToKick: FriendsChatRankSchema.optional(),
    rankToLS: FriendsChatRankSchema.optional(),
    coinshare: z.boolean().optional(),
  })
  .passthrough();

export type FriendsChat = z.infer<typeof FriendsChatSchema>;
