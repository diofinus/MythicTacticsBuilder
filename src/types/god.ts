import type { Faction } from './unit';

export type GodType = 'Offensive' | 'Defensive' | 'Utility';

export interface God {
  id: string;
  name: string;
  type: GodType;
  skill: string;
  synergyFaction: Faction;
  imageUrl?: string;
}
