// src/http/middlewares/error-handler.ts
import type { FastifyError, FastifyReply, FastifyRequest } from "fastify";
import { HttpError } from "@/http/_errors/http-error";

export function errorHandler(
  error: FastifyError,
  _request: FastifyRequest,
  reply: FastifyReply
) {
  if (error instanceof HttpError) {
    return reply.status(error.statusCode).send({
      error: error.message,
    });
  }

  // Erros do Zod são mapeados pelo fastify-type-provider-zod, mas se escaparem:
  if (error.validation) {
    return reply.status(400).send({
      error: "Validation failed",
      details: error.validation,
    });
  }

  reply.status(500).send({
    error: "Internal server error",
  });
}
