import type { Faction } from './unit';

export interface God {
  id: string;
  name: string;
  skill: string;
  synergyFaction: Faction;
  imageUrl?: string;
}
