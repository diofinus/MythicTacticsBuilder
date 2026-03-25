import { useState } from 'react';
import type { God, Faction } from '@/types';
import { GodCard } from './GodCard';
import { GodDetail } from './GodDetail';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select';
import { Search } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface GodListProps {
  gods: God[];
  factions: Faction[];
  loading: boolean;
}

export function GodList({ gods, factions, loading }: GodListProps) {
  const [search, setSearch] = useState('');
  const [factionFilter, setFactionFilter] = useState<Faction | 'all'>('all');
  const [selectedGod, setSelectedGod] = useState<God | null>(null);

  const filtered = gods.filter((god) => {
    const matchesSearch = !search || god.name.toLowerCase().includes(search.toLowerCase());
    const matchesFaction = factionFilter === 'all' || god.synergyFaction === factionFilter;
    return matchesSearch && matchesFaction;
  });

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex gap-2">
          <Skeleton className="h-10 flex-1" />
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-36" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
          <Input
            placeholder="Search gods..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select
          value={factionFilter}
          onValueChange={(val) => setFactionFilter(val as Faction | 'all')}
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
      </div>

      {filtered.length === 0 ? (
        <div className="text-muted-foreground py-12 text-center">
          No gods found matching your filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((god) => (
            <GodCard key={god.id} god={god} onClick={() => setSelectedGod(god)} />
          ))}
        </div>
      )}

      <GodDetail
        god={selectedGod}
        open={!!selectedGod}
        onOpenChange={(open) => !open && setSelectedGod(null)}
      />
    </div>
  );
}
