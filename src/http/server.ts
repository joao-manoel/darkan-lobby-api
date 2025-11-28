// src/http/server.ts
import Fastify from "fastify";
import {
  ZodTypeProvider,
  validatorCompiler,
  serializerCompiler,
} from "fastify-type-provider-zod";

import { appRoutes } from "@/http/app";
import { env } from "@/env";
import { errorHandler } from "@/http/middlewares/error-handler";

export async function buildServer() {
  const app = Fastify({
    logger: env.NODE_ENV !== "test",
    serializerOpts: {
      rounding: "ceil",
    },
  }).withTypeProvider<ZodTypeProvider>();

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  app.setErrorHandler(errorHandler);

  await app.register(appRoutes, { prefix: "/api" });

  return app;
}
