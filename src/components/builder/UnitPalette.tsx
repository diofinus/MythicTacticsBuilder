import { useState } from 'react';
import type { Unit, Faction } from '@/types';
import { DraggableUnit } from './DraggableUnit';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search } from 'lucide-react';

const FACTIONS: Faction[] = [
  'Kami',
  'Babylon',
  'Olympus',
  'Shenzou',
  'Yggdrasil',
  'Niles',
  'Neutral',
];
const STARS = [1, 2, 3, 4, 5, 6];

interface UnitPaletteProps {
  units: Unit[];
}

export function UnitPalette({ units }: UnitPaletteProps) {
  const [search, setSearch] = useState('');
  const [factionFilter, setFactionFilter] = useState<Faction | 'all'>('all');
  const [starsFilter, setStarsFilter] = useState<number | 'all'>('all');

  const filtered = units.filter((u) => {
    const matchesSearch = !search || u.name.toLowerCase().includes(search.toLowerCase());
    const matchesFaction = factionFilter === 'all' || u.faction === factionFilter;
    const matchesStars = starsFilter === 'all' || u.stars === starsFilter;
    return matchesSearch && matchesFaction && matchesStars;
  });

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold">Unit Palette</h3>
      <div className="relative">
        <Search className="text-muted-foreground absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2" />
        <Input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-8 pl-8 text-sm"
        />
      </div>
      <div className="flex gap-1.5">
        <Select value={factionFilter} onValueChange={(v) => setFactionFilter(v as Faction | 'all')}>
          <SelectTrigger className="h-7 flex-1 text-xs">
            <SelectValue placeholder="Faction" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            {FACTIONS.map((f) => (
              <SelectItem key={f} value={f}>
                {f}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={starsFilter === 'all' ? 'all' : String(starsFilter)}
          onValueChange={(v) => setStarsFilter(v === 'all' ? 'all' : Number(v))}
        >
          <SelectTrigger className="h-7 flex-1 text-xs">
            <SelectValue placeholder="Stars" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            {STARS.map((s) => (
              <SelectItem key={s} value={String(s)}>
                {'★'.repeat(s)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="max-h-125 space-y-1.5 overflow-y-auto pr-1">
        {filtered.map((unit) => (
          <DraggableUnit key={unit.id} unit={unit} />
        ))}
        {filtered.length === 0 && (
          <p className="text-muted-foreground py-4 text-center text-xs">No units found</p>
        )}
      </div>
    </div>
  );
}
