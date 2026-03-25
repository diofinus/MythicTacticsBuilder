import type { ActiveSynergy } from '@/types';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Layers } from 'lucide-react';

interface SynergyPanelProps {
  synergies: ActiveSynergy[];
}

export function SynergyPanel({ synergies }: SynergyPanelProps) {
  if (synergies.length === 0) {
    return (
      <div className="text-muted-foreground py-4 text-center text-xs">
        Add units to see synergies
      </div>
    );
  }

  // Group by faction, show highest tier
  const factionMap = new Map<string, ActiveSynergy[]>();
  for (const s of synergies) {
    const list = factionMap.get(s.synergy.faction) ?? [];
    list.push(s);
    factionMap.set(s.synergy.faction, list);
  }

  return (
    <div className="space-y-3">
      <h3 className="flex items-center gap-1.5 text-sm font-semibold">
        <Layers className="h-4 w-4" />
        Synergies
      </h3>
      <div className="space-y-2">
        {Array.from(factionMap.entries()).map(([faction, tiers]) => {
          const highest = tiers[tiers.length - 1];
          const anyActive = tiers.some((t) => t.isActive);

          return (
            <div
              key={faction}
              className={`rounded-lg border p-2 text-sm ${
                anyActive ? 'border-primary/50 bg-primary/5' : 'border-border'
              }`}
            >
              <div className="mb-1 flex items-center justify-between">
                <span className="text-xs font-medium">{faction}</span>
                <Badge variant={anyActive ? 'default' : 'outline'} className="text-[10px]">
                  {highest.currentCount}/{highest.synergy.requiredCount}
                </Badge>
              </div>
              <Progress
                value={Math.min((highest.currentCount / highest.synergy.requiredCount) * 100, 100)}
                className="h-1.5"
              />
              {anyActive && (
                <p className="text-muted-foreground mt-1 text-[10px]">
                  {tiers
                    .filter((t) => t.isActive)
                    .map((t) => t.synergy.bonusDescription)
                    .join(', ')}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
