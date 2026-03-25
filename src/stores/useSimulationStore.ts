import { create } from 'zustand';
import type { SimulationResult, TeamSlot } from '@/types';
import { runSimulation, generateDummyEnemyTeam } from '@/lib/simulation';

interface SimulationStoreState {
  result: SimulationResult | null;
  isSimulating: boolean;

  simulate: (teamSlots: TeamSlot[], hpBonus?: number, attackBonus?: number) => void;
  clearResult: () => void;
}

export const useSimulationStore = create<SimulationStoreState>((set) => ({
  result: null,
  isSimulating: false,

  simulate: (teamSlots, hpBonus = 0, attackBonus = 0) => {
    set({ isSimulating: true });

    // Run in a microtask to allow UI to show loading state
    queueMicrotask(() => {
      const enemySlots = generateDummyEnemyTeam(teamSlots);
      const result = runSimulation(teamSlots, enemySlots, hpBonus, attackBonus);
      set({ result, isSimulating: false });
    });
  },

  clearResult: () => set({ result: null }),
}));
