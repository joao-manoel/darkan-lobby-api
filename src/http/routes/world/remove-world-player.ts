// src/http/routes/world/remove-world-player.ts
import type { FastifyInstance } from "fastify";
import { WorldPlayerActionSchema } from "@/domain/dto/world-player-action.schema";
import { worldPlayersService } from "@/domain/worlds/world-players.service";
import { z } from "zod";
import type { ZodTypeProvider } from "fastify-type-provider-zod";

export async function removeWorldPlayerRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/removeworldplayer",
    {
      schema: {
        tags: ["World"],
        summary: "Unregister player from world",
        body: WorldPlayerActionSchema,
        response: {
          200: z.boolean(),
        },
      },
    },
    async (request, reply) => {
      const ok = worldPlayersService.removePlayer(request.body);
      return reply.status(200).send(ok);
    }
  );
}
