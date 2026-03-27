import { useDroppable } from '@dnd-kit/core';
import type { TeamSlot, UnitTier } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Heart, Swords, X, ChevronUp, ChevronDown } from 'lucide-react';

const TIER_COLORS: Record<UnitTier, string> = {
  bronze: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
  silver: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-200',
  gold: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
};

interface DroppableSlotProps {
  slot: TeamSlot;
  onRemove: (row: number, col: number) => void;
  onCycleTier?: (row: number, col: number, direction: 'up' | 'down') => void;
}

export function DroppableSlot({ slot, onRemove, onCycleTier }: DroppableSlotProps) {
  const { isOver, setNodeRef } = useDroppable({
    id: `slot-${slot.row}-${slot.col}`,
    data: { row: slot.row, col: slot.col },
  });

  const label = slot.row === 0 ? 'Front' : 'Back';

  return (
    <div
      ref={setNodeRef}
      className={`relative flex min-h-30 flex-col items-center justify-center rounded-lg border-2 border-dashed p-2 transition-all ${
        isOver
          ? 'border-primary bg-primary/10'
          : slot.unit
            ? 'border-border bg-card border-solid'
            : 'border-muted-foreground/20 bg-muted/30'
      }`}
    >
      {slot.unit ? (
        <>
          <button
            onClick={() => onRemove(slot.row, slot.col)}
            className="bg-destructive/10 hover:bg-destructive/20 text-destructive absolute top-1 right-1 rounded-full p-0.5 transition-colors"
          >
            <X className="h-3 w-3" />
          </button>
          {onCycleTier && (
            <div className="absolute top-1 left-1 flex flex-col gap-0.5">
              <button
                onClick={() => onCycleTier(slot.row, slot.col, 'up')}
                className="bg-muted hover:bg-muted-foreground/20 rounded p-0.5 transition-colors"
              >
                <ChevronUp className="h-3 w-3" />
              </button>
              <button
                onClick={() => onCycleTier(slot.row, slot.col, 'down')}
                className="bg-muted hover:bg-muted-foreground/20 rounded p-0.5 transition-colors"
              >
                <ChevronDown className="h-3 w-3" />
              </button>
            </div>
          )}
          <Badge className={`mt-1 text-[10px] capitalize ${TIER_COLORS[slot.tier]}`}>
            {slot.tier}
          </Badge>
          <p className="text-center text-sm font-medium">{slot.unit.name}</p>
          <Badge variant="outline" className="mt-1 text-[10px]">
            {slot.unit.faction}
          </Badge>
          <div className="text-muted-foreground mt-1.5 flex gap-2 text-xs">
            <span className="flex items-center gap-0.5">
              <Heart className="h-3 w-3" /> {slot.unit.stats.hp}
            </span>
            <span className="flex items-center gap-0.5">
              <Swords className="h-3 w-3" /> {slot.unit.stats.attack}
            </span>
          </div>
        </>
      ) : (
        <>
          <div className="border-muted-foreground/30 text-muted-foreground/40 flex h-6 w-6 items-center justify-center rounded-full border-2 border-dashed text-lg">
            +
          </div>
          <p className="text-muted-foreground/50 mt-1 text-[10px]">
            {label} {slot.col + 1}
          </p>
        </>
      )}
    </div>
  );
}
