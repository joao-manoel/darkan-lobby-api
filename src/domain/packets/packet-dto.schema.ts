import { z } from "zod";

export const PacketDtoSchema = z.object({
  username: z.string(),
  packets: z.array(z.unknown()),
});

export type PacketDto = z.infer<typeof PacketDtoSchema>;
