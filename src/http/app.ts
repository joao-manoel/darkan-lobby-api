import type { FastifyInstance } from "fastify";
import { apiKeyAuth } from "@/http/middlewares/api-key-auth";
import { authWorldLoginRoute } from "@/http/routes/auth/auth-world-login";
import { getAccountRoute } from "@/http/routes/auth/get-account";
import { addWorldRoute } from "@/http/routes/world/add-world";
import { getAccountAuthRoute } from "@/http/routes/auth/get-account-auth";
import { getAccountByDisplayRoute } from "@/http/routes/auth/get-account-by-display";
import { addWorldPlayerRoute } from "@/http/routes/world/add-world-player";
import { removeWorldPlayerRoute } from "@/http/routes/world/remove-world-player";

export async function appRoutes(app: FastifyInstance) {
  await app.register(apiKeyAuth);

  await app.register(authWorldLoginRoute);
  await app.register(getAccountRoute);
  await app.register(getAccountAuthRoute);
  await app.register(getAccountByDisplayRoute);

  await app.register(addWorldRoute);
  await app.register(addWorldPlayerRoute);
  await app.register(removeWorldPlayerRoute);
}
