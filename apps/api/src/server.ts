import Fastify from "fastify";
import cors from "@fastify/cors";
import {
  bootstrapResponseSchema,
  pullRequestSchema,
  pullResponseSchema,
  GACHA_CONFIG,
  ENEMIES
} from "@pocketrealm/shared";
import { GameService, MathRandomSource } from "./game-service";
import { InMemoryPlayerRepository } from "./store";

const app = Fastify({ logger: true });
const gameService = new GameService(new InMemoryPlayerRepository(), new MathRandomSource());

await app.register(cors, {
  origin: true
});

app.get("/health", async () => ({ ok: true }));

app.get("/api/bootstrap", async () => {
  const bootstrap = await gameService.getBootstrap();
  const payload = {
    ...bootstrap,
    enemies: ENEMIES,
    gacha: GACHA_CONFIG
  };

  return bootstrapResponseSchema.parse(payload);
});

app.post("/api/gacha/pull", async (request, reply) => {
  const body = pullRequestSchema.parse(request.body);

  try {
    const payload = await gameService.pull(body.count);
    return pullResponseSchema.parse(payload);
  } catch (error) {
    return reply.status(400).send({
      message: error instanceof Error ? error.message : "Pull failed."
    });
  }
});

app.post("/api/player/reset", async () => {
  return {
    player: await gameService.resetPlayer()
  };
});

const port = Number(process.env.PORT ?? 3001);

app.listen({ host: "0.0.0.0", port }).catch((error) => {
  app.log.error(error);
  process.exit(1);
});
