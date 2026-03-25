import { useState } from 'react';
import type { God, GodType } from '@/types';
import { GodCard } from './GodCard';
import { GodDetail } from './GodDetail';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const GOD_TYPES: GodType[] = ['Offensive', 'Defensive', 'Utility'];

interface GodListProps {
  gods: God[];
  loading: boolean;
}

export function GodList({ gods, loading }: GodListProps) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<GodType | 'all'>('all');
  const [selectedGod, setSelectedGod] = useState<God | null>(null);

  const filtered = gods.filter((god) => {
    const matchesSearch = !search || god.name.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'all' || god.type === typeFilter;
    return matchesSearch && matchesType;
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
        <Select value={typeFilter} onValueChange={(val) => setTypeFilter(val as GodType | 'all')}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            {GOD_TYPES.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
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
