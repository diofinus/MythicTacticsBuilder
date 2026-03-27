import type { Unit } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Heart, Swords, Star } from 'lucide-react';

const TIER_LABELS = ['bronze', 'silver', 'gold'] as const;

const TIER_COLORS: Record<string, string> = {
  bronze: 'text-amber-700 dark:text-amber-400',
  silver: 'text-gray-400 dark:text-gray-300',
  gold: 'text-yellow-500 dark:text-yellow-400',
};

interface UnitDetailProps {
  unit: Unit | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UnitDetail({ unit, open, onOpenChange }: UnitDetailProps) {
  if (!unit) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">{unit.name}</DialogTitle>
          <DialogDescription className="flex flex-wrap gap-1.5">
            <Badge>{unit.faction}</Badge>
            <Badge variant="outline">{unit.abilityTrigger}</Badge>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Stars */}
          <div className="flex items-center gap-1">
            {Array.from({ length: unit.stars }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            ))}
            {Array.from({ length: 6 - unit.stars }).map((_, i) => (
              <Star key={i} className="text-muted-foreground/30 h-4 w-4" />
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 dark:bg-red-950/30">
              <Heart className="h-5 w-5 text-red-500" />
              <div>
                <p className="text-muted-foreground text-xs">Health</p>
                <p className="font-bold">{unit.stats.hp}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-orange-50 p-3 dark:bg-orange-950/30">
              <Swords className="h-5 w-5 text-orange-500" />
              <div>
                <p className="text-muted-foreground text-xs">Attack</p>
                <p className="font-bold">{unit.stats.attack}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Ability Tiers */}
          <div className="space-y-1.5">
            <h4 className="text-sm font-semibold">Ability</h4>
            <div className="space-y-2">
              {TIER_LABELS.map((tier) => (
                <div key={tier} className="bg-muted rounded-lg p-3">
                  <span className={`text-xs font-semibold capitalize ${TIER_COLORS[tier]}`}>
                    {tier}
                  </span>
                  <p className="text-muted-foreground mt-1 text-sm">
                    {unit.abilityDescriptions[tier]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
