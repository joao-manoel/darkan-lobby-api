// src/http/routes/world/add-world.ts
import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  WorldInfoSchema,
  type WorldInfo,
} from "@/domain/worlds/world-info.schema";
import { worldRegistryService } from "@/domain/worlds/world-registry.service";

export async function addWorldRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/addworld",
    {
      schema: {
        tags: ["World"],
        summary: "Register a world in the lobby",
        body: WorldInfoSchema,
        // não coloca response aqui pra não ter interferência, o Java só quer um boolean
      },
    },
    async (request, reply) => {
      const worldInfo = request.body as WorldInfo;

      const ok = worldRegistryService.registerWorld(worldInfo);

      // Gson espera JSON boolean na raiz: true/false
      return reply
        .status(200)
        .type("application/json")
        .send(ok === true);
    }
  );
}
