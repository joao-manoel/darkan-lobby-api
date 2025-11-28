import fp from "fastify-plugin";
import type { FastifyInstance } from "fastify";
import { env } from "@/env";
import { UnauthorizedError } from "@/http/_errors/unauthorized-error";

export const apiKeyAuth = fp(async function apiKeyAuthPlugin(
  app: FastifyInstance
) {
  app.addHook("onRequest", async (request) => {
    const keyHeader = request.headers["key"];

    if (!keyHeader || keyHeader !== env.LOBBY_API_KEY) {
      console.log("invalid lobby API key")
      throw new UnauthorizedError("Invalid lobby API key.");
    }
  });
});
