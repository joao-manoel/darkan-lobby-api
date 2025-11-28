import { buildServer } from "@/http/server";
import { env } from "@/env";

async function main() {
  const app = await buildServer();
  await app.listen({ port: env.LOBBY_PORT, host: "0.0.0.0" });
  console.log(`Lobby API listening on :${env.LOBBY_PORT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
