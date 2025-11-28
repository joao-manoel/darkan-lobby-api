// src/domain/worlds/world-registry.service.ts
import type { WorldInfo } from "@/domain/worlds/world-info.schema";

class WorldRegistryService {
  private worldsByNumber = new Map<number, WorldInfo>();

  registerWorld(info: WorldInfo): boolean {
    this.worldsByNumber.set(info.number, info);
    return true;
  }

  unregisterWorld(number: number): boolean {
    return this.worldsByNumber.delete(number);
  }

  getWorld(number: number): WorldInfo | null {
    return this.worldsByNumber.get(number) ?? null;
  }

  listWorlds(): WorldInfo[] {
    return Array.from(this.worldsByNumber.values());
  }
}

export const worldRegistryService = new WorldRegistryService();
