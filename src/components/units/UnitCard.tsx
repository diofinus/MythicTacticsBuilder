import type { Unit } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, Swords } from 'lucide-react';

const FACTION_COLORS: Record<string, string> = {
  Kami: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
  Babylon: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
  Olympus: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  Shenzou: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  Yggdrasil: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  Niles: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200',
  Neutral: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
};

const TIER_COLORS: Record<string, string> = {
  bronze: 'text-amber-700 dark:text-amber-400',
  silver: 'text-gray-400 dark:text-gray-300',
  gold: 'text-yellow-500 dark:text-yellow-400',
};

interface UnitCardProps {
  unit: Unit;
  onClick?: () => void;
  compact?: boolean;
  draggable?: boolean;
}

export function UnitCard({ unit, onClick, compact = false }: UnitCardProps) {
  if (compact) {
    return (
      <div
        onClick={onClick}
        className="bg-card hover:border-primary/50 flex cursor-pointer items-center gap-2 rounded-md border p-2 transition-colors"
      >
        <div className="bg-muted flex h-8 w-8 items-center justify-center rounded text-xs font-bold">
          {unit.cost}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{unit.name}</p>
          <div className="flex gap-1">
            <Badge
              variant="outline"
              className={`px-1 py-0 text-[10px] ${FACTION_COLORS[unit.faction]}`}
            >
              {unit.faction}
            </Badge>
          </div>
        </div>
        <div className="text-muted-foreground flex gap-2 text-xs">
          <span className="flex items-center gap-0.5">
            <Heart className="h-3 w-3" /> {unit.stats.hp}
          </span>
          <span className="flex items-center gap-0.5">
            <Swords className="h-3 w-3" /> {unit.stats.attack}
          </span>
        </div>
      </div>
    );
  }

  return (
    <Card
      onClick={onClick}
      className="hover:border-primary/50 h-full cursor-pointer transition-colors"
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <CardTitle className="text-base">{unit.name}</CardTitle>
          <div className="flex items-center gap-1">
            <span className={`text-xs font-bold ${TIER_COLORS[unit.tier]}`}>
              {'★'.repeat(unit.stars)}
            </span>
            <Badge variant="secondary" className="text-xs">
              {unit.cost}g
            </Badge>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Badge className={FACTION_COLORS[unit.faction]}>{unit.faction}</Badge>
          <Badge variant="outline">{unit.class}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex gap-4 text-sm">
          <span className="flex items-center gap-1 text-red-500">
            <Heart className="h-3.5 w-3.5" /> {unit.stats.hp}
          </span>
          <span className="flex items-center gap-1 text-orange-500">
            <Swords className="h-3.5 w-3.5" /> {unit.stats.attack}
          </span>
        </div>
        <div className="text-muted-foreground text-xs">
          <span className="text-foreground font-medium">{unit.ability.name}</span> (
          {unit.ability.trigger}) — {unit.ability.description}
        </div>
      </CardContent>
    </Card>
  );
}
