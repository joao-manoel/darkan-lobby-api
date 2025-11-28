import type { FastifyInstance } from "fastify";
import { LoginRequestSchema } from "@/domain/dto/login-request-schema";
import { AccountSchema } from "@/domain/accounts/account.schema";
import { accountService } from "@/domain/accounts/account.service";
import type { ZodTypeProvider } from "fastify-type-provider-zod";

export async function getAccountByDisplayRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/getaccountbydisplay",
    {
      schema: {
        tags: ["Auth"],
        summary: "Get account by display name (no auth)",
        body: LoginRequestSchema, // password é ignorado (Java manda "cock")
        response: {
          200: AccountSchema.nullable(),
        },
      },
    },
    async (request, reply) => {
      const { username: displayName } = request.body;

      const account = await accountService.getByDisplayName(displayName);

      return reply.status(200).send(account);
    }
  );
}
