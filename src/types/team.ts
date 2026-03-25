import type { Unit } from './unit';
import type { God } from './god';
import type { ActiveSynergy } from './synergy';

export interface TeamSlot {
  row: number; // 0 = frontline, 1 = backline
  col: number; // 0-2
  unit: Unit | null;
}

export interface TeamComp {
  id: string;
  name: string;
  god: God | null;
  slots: TeamSlot[];
  synergies: ActiveSynergy[];
  createdAt: string;
}

export function createEmptySlots(): TeamSlot[] {
  return [
    { row: 0, col: 0, unit: null },
    { row: 0, col: 1, unit: null },
    { row: 0, col: 2, unit: null },
    { row: 1, col: 0, unit: null },
    { row: 1, col: 1, unit: null },
    { row: 1, col: 2, unit: null },
  ];
}
