import type { MetaPreset } from '@/lib/api/presets';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const TIER_COLORS: Record<string, string> = {
  S: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  A: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  B: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  C: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
};

interface PresetCardProps {
  preset: MetaPreset;
  onLoad: (preset: MetaPreset) => void;
}

export function PresetCard({ preset, onLoad }: PresetCardProps) {
  const units = preset.teamData.slots.filter((s) => s.unit).map((s) => s.unit!);

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <CardTitle className="text-base">{preset.name}</CardTitle>
          <Badge className={TIER_COLORS[preset.tier]}>Tier {preset.tier}</Badge>
        </div>
        {preset.teamData.god && (
          <Badge variant="outline" className="w-fit">
            {preset.teamData.god.name}
          </Badge>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-muted-foreground text-sm">{preset.description}</p>

        <div className="flex flex-wrap gap-1">
          {units.map((unit) => (
            <Badge key={unit.id} variant="secondary" className="text-xs">
              {unit.name}
            </Badge>
          ))}
        </div>

        {preset.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {preset.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-[10px]">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        <Button size="sm" className="w-full" onClick={() => onLoad(preset)}>
          Load into Builder
          <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
        </Button>
      </CardContent>
    </Card>
  );
}
