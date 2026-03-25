import { useDraggable } from '@dnd-kit/core';
import type { Unit } from '@/types';
import { UnitCard } from '@/components/units/UnitCard';

interface DraggableUnitProps {
  unit: Unit;
}

export function DraggableUnit({ unit }: DraggableUnitProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `unit-${unit.id}`,
    data: { unit },
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        zIndex: 50,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      className={`touch-none ${isDragging ? 'opacity-50' : ''}`}
    >
      <UnitCard unit={unit} compact />
    </div>
  );
}
