import type { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { LoginRequestSchema } from "@/domain/dto/login-request-schema";
import { AccountSchema } from "@/domain/accounts/account.schema";
import { accountService } from "@/domain/accounts/account.service";

export async function authWorldLoginRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/authworldlogin",
    {
      schema: {
        tags: ["Auth"],
        summary: "Authenticate account for world login",
        body: LoginRequestSchema,
        response: {
          200: AccountSchema.nullable(),
        },
      },
    },
    async (request, reply) => {
      // Agora request.body É TIPADO
      const { username, password } = request.body;

      const account = await accountService.authenticate(username, password);
      return reply.status(200).send(account);
    }
  );
}
