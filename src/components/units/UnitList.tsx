import { useState } from 'react';
import type { Unit, Faction } from '@/types';
import { UnitCard } from './UnitCard';
import { UnitDetail } from './UnitDetail';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select';
import { Search } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const STARS = [1, 2, 3, 4, 5, 6];

interface UnitListProps {
  units: Unit[];
  factions: Faction[];
  loading: boolean;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  factionFilter: Faction | 'all';
  onFactionChange: (faction: Faction | 'all') => void;
  starsFilter: number | 'all';
  onStarsChange: (stars: number | 'all') => void;
}

export function UnitList({
  units,
  factions,
  loading,
  searchQuery,
  onSearchChange,
  factionFilter,
  onFactionChange,
  starsFilter,
  onStarsChange,
}: UnitListProps) {
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex gap-2">
          <Skeleton className="h-10 flex-1" />
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-40" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
          <Input
            placeholder="Search units..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select
          value={factionFilter}
          onValueChange={(val) => onFactionChange(val as Faction | 'all')}
        >
          <SelectTrigger className="w-full sm:w-40">
            <span>{factionFilter === 'all' ? 'All Factions' : factionFilter}</span>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Factions</SelectItem>
            {factions.map((f) => (
              <SelectItem key={f} value={f}>
                {f}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={starsFilter === 'all' ? 'all' : String(starsFilter)}
          onValueChange={(val) => onStarsChange(val === 'all' ? 'all' : Number(val))}
        >
          <SelectTrigger className="w-full sm:w-36">
            <span>
              {starsFilter === 'all' ? 'All Stars' : '★'.repeat(starsFilter as number)}
            </span>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Stars</SelectItem>
            {STARS.map((s) => (
              <SelectItem key={s} value={String(s)}>
                {'★'.repeat(s)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Unit Grid */}
      {units.length === 0 ? (
        <div className="text-muted-foreground py-12 text-center">
          No units found matching your filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {units.map((unit) => (
            <UnitCard key={unit.id} unit={unit} onClick={() => setSelectedUnit(unit)} />
          ))}
        </div>
      )}

      <UnitDetail
        unit={selectedUnit}
        open={!!selectedUnit}
        onOpenChange={(open) => !open && setSelectedUnit(null)}
      />
    </div>
  );
}
