import { useState, useEffect } from 'react';
import type { MetaPreset } from '@/lib/api/presets';
import { fetchMetaPresets } from '@/lib/api';
import { PresetCard } from './PresetCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';

interface PresetListProps {
  onLoad: (preset: MetaPreset) => void;
}

export function PresetList({ onLoad }: PresetListProps) {
  const [presets, setPresets] = useState<MetaPreset[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMetaPresets()
      .then(setPresets)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-48" />
        ))}
      </div>
    );
  }

  const tiers = ['all', 'S', 'A', 'B', 'C'] as const;

  return (
    <Tabs defaultValue="all">
      <TabsList>
        {tiers.map((tier) => (
          <TabsTrigger key={tier} value={tier}>
            {tier === 'all' ? 'All' : `Tier ${tier}`}
          </TabsTrigger>
        ))}
      </TabsList>

      {tiers.map((tier) => {
        const filtered = tier === 'all' ? presets : presets.filter((p) => p.tier === tier);

        return (
          <TabsContent key={tier} value={tier}>
            {filtered.length === 0 ? (
              <div className="text-muted-foreground py-12 text-center">
                No presets available for this tier yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((preset) => (
                  <PresetCard key={preset.id} preset={preset} onLoad={onLoad} />
                ))}
              </div>
            )}
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
