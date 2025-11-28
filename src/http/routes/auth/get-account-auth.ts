import type { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { LoginRequestSchema } from "@/domain/dto/login-request-schema";
import { AccountSchema } from "@/domain/accounts/account.schema";
import { accountService } from "@/domain/accounts/account.service";

export async function getAccountAuthRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/getaccountauth",
    {
      schema: {
        tags: ["Auth"],
        summary: "Get account with authentication",
        body: LoginRequestSchema,
        response: {
          200: AccountSchema.nullable(),
        },
      },
    },
    async (request, reply) => {
      const { username, password } = request.body;

      const account = await accountService.authenticate(username, password);

      return reply.status(200).send(account);
    },
  );
}
