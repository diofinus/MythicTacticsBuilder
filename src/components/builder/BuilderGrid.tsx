import type { TeamSlot } from '@/types';
import { DroppableSlot } from './DroppableSlot';
import { Separator } from '@/components/ui/separator';

interface BuilderGridProps {
  slots: TeamSlot[];
  onRemove: (row: number, col: number) => void;
}

export function BuilderGrid({ slots, onRemove }: BuilderGridProps) {
  const frontline = slots.filter((s) => s.row === 0);
  const backline = slots.filter((s) => s.row === 1);

  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-muted-foreground mb-2 text-xs font-semibold tracking-wider uppercase">
          Frontline (Tanks)
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {frontline.map((slot) => (
            <DroppableSlot key={`${slot.row}-${slot.col}`} slot={slot} onRemove={onRemove} />
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-muted-foreground mb-2 text-xs font-semibold tracking-wider uppercase">
          Backline (DPS/Support)
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {backline.map((slot) => (
            <DroppableSlot key={`${slot.row}-${slot.col}`} slot={slot} onRemove={onRemove} />
          ))}
        </div>
      </div>
    </div>
  );
}
