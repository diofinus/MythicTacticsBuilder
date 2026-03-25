import { useEffect } from 'react';
import { useUnitStore } from '@/stores/useUnitStore';
import { GodList } from '@/components/gods/GodList';

export function GodsPage() {
  const { gods, factions, loading, fetchAll } = useUnitStore();

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Gods</h1>
        <p className="text-muted-foreground">
          Explore gods, their skills, and synergy faction alignments.
        </p>
      </div>
      <GodList gods={gods} factions={factions} loading={loading} />
    </div>
  );
}
