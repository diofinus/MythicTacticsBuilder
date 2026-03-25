import { useNavigate } from 'react-router';
import { useBuilderStore } from '@/stores/useBuilderStore';
import { PresetList } from '@/components/meta/PresetList';
import type { MetaPreset } from '@/lib/api/presets';

export function MetaPage() {
  const navigate = useNavigate();
  const loadBuild = useBuilderStore((s) => s.loadBuild);

  const handleLoad = (preset: MetaPreset) => {
    loadBuild(preset.teamData);
    navigate('/builder');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Meta Compositions</h1>
        <p className="text-muted-foreground">
          Curated team compositions ranked by tier. Load any preset into the builder.
        </p>
      </div>
      <PresetList onLoad={handleLoad} />
    </div>
  );
}
