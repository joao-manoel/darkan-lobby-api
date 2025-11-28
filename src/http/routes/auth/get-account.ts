import type { FastifyInstance } from "fastify";
import { LoginRequestSchema } from "@/domain/dto/login-request-schema";
import { AccountSchema } from "@/domain/accounts/account.schema";
import { accountService } from "@/domain/accounts/account.service";
import type { ZodTypeProvider } from "fastify-type-provider-zod";

export async function getAccountRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/getaccount",
    {
      schema: {
        tags: ["Auth"],
        summary: "Get account by username (no auth)",
        body: LoginRequestSchema, // password é ignorado (no Java é sempre "cock")
        response: {
          200: AccountSchema.nullable(),
        },
      },
    },
    async (request, reply) => {
      const { username } = request.body;

      const account = await accountService.getByUsername(username);

      return reply.status(200).send(account);
    }
  );
}
