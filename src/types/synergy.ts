import type { Faction } from './unit';

export interface SynergyBonus {
  hp?: number;
  attack?: number;
  description: string;
}

export interface Synergy {
  id: string;
  faction: Faction;
  requiredCount: number;
  bonusDescription: string;
  bonusStats: SynergyBonus;
}

export interface ActiveSynergy {
  synergy: Synergy;
  currentCount: number;
  isActive: boolean;
}
