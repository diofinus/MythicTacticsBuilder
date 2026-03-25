import { useEffect } from 'react';
import { useUnitStore } from '@/stores/useUnitStore';
import { UnitList } from '@/components/units/UnitList';

export function UnitsPage() {
  const {
    loading,
    fetchAll,
    filteredUnits,
    factions,
    searchQuery,
    setSearchQuery,
    factionFilter,
    setFactionFilter,
    starsFilter,
    setStarsFilter,
  } = useUnitStore();

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Units</h1>
        <p className="text-muted-foreground">
          Browse all units, their stats, abilities, and factions.
        </p>
      </div>
      <UnitList
        units={filteredUnits()}
        loading={loading}
        factions={factions}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        factionFilter={factionFilter}
        onFactionChange={setFactionFilter}
        starsFilter={starsFilter}
        onStarsChange={setStarsFilter}
      />
    </div>
  );
}
