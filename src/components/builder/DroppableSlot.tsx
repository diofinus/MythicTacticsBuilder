import { useDroppable } from '@dnd-kit/core';
import type { TeamSlot } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Heart, Swords, X } from 'lucide-react';

interface DroppableSlotProps {
  slot: TeamSlot;
  onRemove: (row: number, col: number) => void;
}

export function DroppableSlot({ slot, onRemove }: DroppableSlotProps) {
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
