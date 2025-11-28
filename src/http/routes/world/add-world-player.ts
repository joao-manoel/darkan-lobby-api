// src/http/routes/world/add-world-player.ts
import type { FastifyInstance } from "fastify";
import { WorldPlayerActionSchema } from "@/domain/dto/world-player-action.schema";
import { worldPlayersService } from "@/domain/worlds/world-players.service";
import { z } from "zod";
import type { ZodTypeProvider } from "fastify-type-provider-zod";

export async function addWorldPlayerRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/addworldplayer",
    {
      schema: {
        tags: ["World"],
        summary: "Register player as online in a world",
        body: WorldPlayerActionSchema,
        response: {
          200: z.boolean(),
        },
      },
    },
    async (request, reply) => {
      const ok = worldPlayersService.addPlayer(request.body);
      return reply.status(200).send(ok);
    }
  );
}
