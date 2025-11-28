// src/domain/worlds/world-players.service.ts
import type { WorldPlayerAction } from "@/domain/dto/world-player-action.schema";

type WorldId = number;

interface OnlinePlayer {
  username: string;
  account: unknown; // você pode trocar pra Account se quiser garantir shape aqui
}

class WorldPlayersService {
  private worlds = new Map<WorldId, Map<string, OnlinePlayer>>();

  addPlayer(action: WorldPlayerAction): boolean {
    const worldId = action.world.id;
    const username = action.account.username.toLowerCase();

    if (!this.worlds.has(worldId)) {
      this.worlds.set(worldId, new Map());
    }
    const worldMap = this.worlds.get(worldId)!;
    worldMap.set(username, { username, account: action.account });
    return true;
  }

  removePlayer(action: WorldPlayerAction): boolean {
    const worldId = action.world.id;
    const username = action.account.username.toLowerCase();

    const worldMap = this.worlds.get(worldId);
    if (!worldMap) return false;

    return worldMap.delete(username);
  }

  listWorldPlayers(worldId: number): OnlinePlayer[] {
    const m = this.worlds.get(worldId);
    if (!m) return [];
    return Array.from(m.values());
  }
}

export const worldPlayersService = new WorldPlayersService();
