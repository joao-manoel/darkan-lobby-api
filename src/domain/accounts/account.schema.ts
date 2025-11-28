import { z } from "zod";

export const AccountSchema = z
  .object({
    username: z.string(),
    displayName: z.string(),
    email: z.string().email().optional().nullable(),
    recoveryEmail: z.string().email().optional().nullable(),
    prevDisplayName: z.string().optional(),
    rights: z.string(), // Java enum Rights -> aqui como string
    banned: z.number().int().nonnegative().default(0),
    muted: z.number().int().nonnegative().default(0),
    lastIp: z.string().optional().nullable(),
    social: z.any().optional(), // Social é complexo, deixamos opaco
  })
  .passthrough(); // deixa campos extras passarem

export type Account = z.infer<typeof AccountSchema>;
