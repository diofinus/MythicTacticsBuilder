import type { CombatEvent } from '@/types';
import { Badge } from '@/components/ui/badge';

interface CombatLogProps {
  events: CombatEvent[];
}

export function CombatLog({ events }: CombatLogProps) {
  // Group by round
  const rounds = new Map<number, CombatEvent[]>();
  for (const event of events) {
    const list = rounds.get(event.round) ?? [];
    list.push(event);
    rounds.set(event.round, list);
  }

  return (
    <div className="max-h-75 space-y-2 overflow-y-auto pr-1">
      <h4 className="text-muted-foreground text-xs font-semibold">Combat Log</h4>
      {Array.from(rounds.entries()).map(([round, roundEvents]) => (
        <div key={round} className="space-y-0.5">
          <p className="text-muted-foreground/60 text-[10px] font-semibold uppercase">
            Round {round}
          </p>
          {roundEvents.map((event, i) => (
            <div
              key={i}
              className={`flex items-center gap-1 py-0.5 text-[11px] ${
                event.isKill ? 'text-red-500' : 'text-muted-foreground'
              }`}
            >
              <span className="font-medium">{event.attackerName}</span>
              <span>&rarr;</span>
              <span>{event.targetName}</span>
              <Badge variant="outline" className="px-1 py-0 text-[9px]">
                -{event.damage}
              </Badge>
              {event.isKill && (
                <Badge variant="destructive" className="px-1 py-0 text-[9px]">
                  KILL
                </Badge>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
