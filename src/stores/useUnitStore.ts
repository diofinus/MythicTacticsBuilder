import { create } from 'zustand';
import type { Unit, God, Synergy, Faction } from '@/types';
import { fetchUnits, fetchGods, fetchSynergies, fetchFactions } from '@/lib/api';

interface UnitStoreState {
  units: Unit[];
  gods: God[];
  synergies: Synergy[];
  factions: Faction[];
  loading: boolean;
  error: string | null;

  // Filters
  searchQuery: string;
  factionFilter: Faction | 'all';
  starsFilter: number | 'all';

  // Actions
  fetchAll: () => Promise<void>;
  setSearchQuery: (query: string) => void;
  setFactionFilter: (faction: Faction | 'all') => void;
  setStarsFilter: (stars: number | 'all') => void;
  filteredUnits: () => Unit[];
}

export const useUnitStore = create<UnitStoreState>((set, get) => ({
  units: [],
  gods: [],
  synergies: [],
  factions: [],
  loading: false,
  error: null,

  searchQuery: '',
  factionFilter: 'all',
  starsFilter: 'all',

  fetchAll: async () => {
    set({ loading: true, error: null });
    try {
      const [units, gods, synergies, factions] = await Promise.all([
        fetchUnits(),
        fetchGods(),
        fetchSynergies(),
        fetchFactions(),
      ]);
      set({ units, gods, synergies, factions, loading: false });
    } catch (err) {
      set({ error: (err as Error).message, loading: false });
    }
  },

  setSearchQuery: (query) => set({ searchQuery: query }),
  setFactionFilter: (faction) => set({ factionFilter: faction }),
  setStarsFilter: (stars) => set({ starsFilter: stars }),

  filteredUnits: () => {
    const { units, searchQuery, factionFilter, starsFilter } = get();
    return units.filter((unit) => {
      const matchesSearch =
        !searchQuery || unit.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFaction = factionFilter === 'all' || unit.faction === factionFilter;
      const matchesStars = starsFilter === 'all' || unit.stars === starsFilter;
      return matchesSearch && matchesFaction && matchesStars;
    });
  },
}));
