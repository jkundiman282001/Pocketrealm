import type { PlayerState } from "@pocketrealm/shared";

export interface PlayerRepository {
  getPlayer(): Promise<PlayerState>;
  savePlayer(player: PlayerState): Promise<void>;
  reset(): Promise<PlayerState>;
}

const baselinePlayer = (): PlayerState => ({
  id: "local-player",
  name: "Trailblazer",
  currency: 2000,
  stamina: 30,
  pityCounter: 0,
  party: [],
  roster: []
});

export class InMemoryPlayerRepository implements PlayerRepository {
  private player = baselinePlayer();

  async getPlayer(): Promise<PlayerState> {
    return structuredClone(this.player);
  }

  async savePlayer(player: PlayerState): Promise<void> {
    this.player = structuredClone(player);
  }

  async reset(): Promise<PlayerState> {
    this.player = baselinePlayer();
    return structuredClone(this.player);
  }
}
