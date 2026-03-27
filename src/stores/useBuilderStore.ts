import { create } from 'zustand';
import type { TeamSlot, God, Unit, ActiveSynergy, TeamComp, UnitTier } from '@/types';
import { createEmptySlots } from '@/types';
import { calculateSynergies } from '@/lib/synergy';
import type { Synergy } from '@/types';

const TIER_ORDER: UnitTier[] = ['bronze', 'silver', 'gold'];

interface BuilderStoreState {
  slots: TeamSlot[];
  selectedGod: God | null;
  activeSynergies: ActiveSynergy[];
  buildName: string;

  // Actions
  placeUnit: (row: number, col: number, unit: Unit) => void;
  removeUnit: (row: number, col: number) => void;
  moveUnit: (fromRow: number, fromCol: number, toRow: number, toCol: number) => void;
  cycleTier: (row: number, col: number, direction: 'up' | 'down') => void;
  setGod: (god: God | null) => void;
  setBuildName: (name: string) => void;
  clearTeam: () => void;
  loadBuild: (comp: TeamComp) => void;
  recalculateSynergies: (allSynergies: Synergy[]) => void;
  getTeamComp: () => TeamComp;
}

export const useBuilderStore = create<BuilderStoreState>((set, get) => ({
  slots: createEmptySlots(),
  selectedGod: null,
  activeSynergies: [],
  buildName: 'My Build',

  placeUnit: (row, col, unit) => {
    set((state) => ({
      slots: state.slots.map((s) =>
        s.row === row && s.col === col ? { ...s, unit, tier: 'bronze' as UnitTier } : s
      ),
    }));
  },

  removeUnit: (row, col) => {
    set((state) => ({
      slots: state.slots.map((s) =>
        s.row === row && s.col === col ? { ...s, unit: null, tier: 'bronze' as UnitTier } : s
      ),
    }));
  },

  moveUnit: (fromRow, fromCol, toRow, toCol) => {
    const { slots } = get();
    const fromSlot = slots.find((s) => s.row === fromRow && s.col === fromCol);
    const toSlot = slots.find((s) => s.row === toRow && s.col === toCol);
    if (!fromSlot || !toSlot) return;

    set({
      slots: slots.map((s) => {
        if (s.row === fromRow && s.col === fromCol)
          return { ...s, unit: toSlot.unit, tier: toSlot.tier };
        if (s.row === toRow && s.col === toCol)
          return { ...s, unit: fromSlot.unit, tier: fromSlot.tier };
        return s;
      }),
    });
  },

  cycleTier: (row, col, direction) => {
    set((state) => ({
      slots: state.slots.map((s) => {
        if (s.row !== row || s.col !== col || !s.unit) return s;
        const idx = TIER_ORDER.indexOf(s.tier);
        const next =
          direction === 'up'
            ? (idx + 1) % TIER_ORDER.length
            : (idx - 1 + TIER_ORDER.length) % TIER_ORDER.length;
        return { ...s, tier: TIER_ORDER[next] };
      }),
    }));
  },

  setGod: (god) => set({ selectedGod: god }),

  setBuildName: (name) => set({ buildName: name }),

  clearTeam: () =>
    set({
      slots: createEmptySlots(),
      selectedGod: null,
      activeSynergies: [],
      buildName: 'My Build',
    }),

  loadBuild: (comp) =>
    set({
      slots: comp.slots,
      selectedGod: comp.god,
      activeSynergies: comp.synergies,
      buildName: comp.name,
    }),

  recalculateSynergies: (allSynergies) => {
    const { slots, selectedGod } = get();
    const activeSynergies = calculateSynergies(slots, selectedGod, allSynergies);
    set({ activeSynergies });
  },

  getTeamComp: () => {
    const { slots, selectedGod, activeSynergies, buildName } = get();
    return {
      id: '',
      name: buildName,
      god: selectedGod,
      slots,
      synergies: activeSynergies,
      createdAt: new Date().toISOString(),
    };
  },
}));
