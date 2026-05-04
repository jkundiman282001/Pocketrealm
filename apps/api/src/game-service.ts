import {
  CHARACTERS,
  GACHA_CONFIG,
  assertValidRates,
  type CharacterDefinition,
  type PlayerState,
  type PullOutcome
} from "@pocketrealm/shared";
import type { PlayerRepository } from "./store";

export interface RandomSource {
  next(): number;
}

export class MathRandomSource implements RandomSource {
  next(): number {
    return Math.random();
  }
}

export class GameService {
  constructor(
    private readonly playerRepository: PlayerRepository,
    private readonly rng: RandomSource
  ) {
    assertValidRates(GACHA_CONFIG);
  }

  async getBootstrap() {
    return {
      player: await this.playerRepository.getPlayer(),
      characters: CHARACTERS
    };
  }

  async pull(count: 1 | 10): Promise<{ results: PullOutcome[]; player: PlayerState }> {
    const player = await this.playerRepository.getPlayer();
    const cost = count === 10 ? GACHA_CONFIG.tenPullCost : GACHA_CONFIG.singlePullCost;

    if (player.currency < cost) {
      throw new Error("Not enough currency for this pull.");
    }

    player.currency -= cost;

    const results = Array.from({ length: count }, () => {
      const result = this.resolveSinglePull(player);
      player.roster.push(result.instance);
      return result;
    });

    await this.playerRepository.savePlayer(player);
    return { results, player };
  }

  async resetPlayer(): Promise<PlayerState> {
    return this.playerRepository.reset();
  }

  private resolveSinglePull(player: PlayerState): PullOutcome {
    const pityReady = player.pityCounter + 1 >= GACHA_CONFIG.rarePityThreshold;
    const rarity = pityReady ? this.rollPityRarity() : this.rollRarity();
    const definition = this.pickCharacterByRarity(rarity);
    const instance = {
      instanceId: `${definition.id}-${crypto.randomUUID()}`,
      characterId: definition.id,
      level: 1,
      copies: 1,
      obtainedAt: new Date().toISOString()
    };

    player.pityCounter = rarity === "Common" ? player.pityCounter + 1 : 0;

    return {
      instance,
      definition,
      triggeredPity: pityReady
    };
  }

  private rollPityRarity(): CharacterDefinition["rarity"] {
    const pityPool: Array<{ rarity: "Rare" | "Epic" | "Legendary"; rate: number }> = [
      { rarity: "Rare", rate: 0.75 },
      { rarity: "Epic", rate: 0.2 },
      { rarity: "Legendary", rate: 0.05 }
    ];

    return this.pickWeighted(pityPool);
  }

  private rollRarity(): CharacterDefinition["rarity"] {
    return this.pickWeighted([
      { rarity: "Common", rate: GACHA_CONFIG.rates.Common },
      { rarity: "Rare", rate: GACHA_CONFIG.rates.Rare },
      { rarity: "Epic", rate: GACHA_CONFIG.rates.Epic },
      { rarity: "Legendary", rate: GACHA_CONFIG.rates.Legendary }
    ]);
  }

  private pickCharacterByRarity(rarity: CharacterDefinition["rarity"]): CharacterDefinition {
    const pool = CHARACTERS.filter((character) => character.rarity === rarity);
    const index = Math.floor(this.rng.next() * pool.length);
    return pool[index];
  }

  private pickWeighted<T extends string>(pool: Array<{ rarity: T; rate: number }>): T {
    const roll = this.rng.next();
    let cursor = 0;

    for (const entry of pool) {
      cursor += entry.rate;
      if (roll <= cursor) {
        return entry.rarity;
      }
    }

    return pool[pool.length - 1].rarity;
  }
}
