import { useEffect, useCallback } from 'react';
import {
  DndContext,
  type DragEndEvent,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { useUnitStore } from '@/stores/useUnitStore';
import { useBuilderStore } from '@/stores/useBuilderStore';
import { useSimulationStore } from '@/stores/useSimulationStore';
import { useBuildShareStore } from '@/stores/useBuildShareStore';
import { getActiveBonuses } from '@/lib/synergy';
import { BuilderGrid } from '@/components/builder/BuilderGrid';
import { UnitPalette } from '@/components/builder/UnitPalette';
import { GodSelector } from '@/components/builder/GodSelector';
import { SynergyPanel } from '@/components/builder/SynergyPanel';
import { SimulationPanel } from '@/components/builder/SimulationPanel';
import { BuilderToolbar } from '@/components/builder/BuilderToolbar';
import { Separator } from '@/components/ui/separator';
import type { Unit } from '@/types';

export function BuilderPage() {
  const { units, gods, synergies, fetchAll } = useUnitStore();
  const {
    slots,
    selectedGod,
    activeSynergies,
    buildName,
    placeUnit,
    removeUnit,
    setGod,
    setBuildName,
    clearTeam,
    recalculateSynergies,
    getTeamComp,
  } = useBuilderStore();
  const { result, isSimulating, simulate } = useSimulationStore();
  const { shareUrl, isSharing, shareBuild, clearShare } = useBuildShareStore();

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  // Recalculate synergies whenever slots or god changes
  useEffect(() => {
    if (synergies.length > 0) {
      recalculateSynergies(synergies);
    }
  }, [slots, selectedGod, synergies, recalculateSynergies]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } }),
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      if (!over) return;

      const unit = active.data.current?.unit as Unit | undefined;
      const targetData = over.data.current as { row: number; col: number } | undefined;

      if (unit && targetData) {
        placeUnit(targetData.row, targetData.col, unit);
      }
    },
    [placeUnit],
  );

  const handleSimulate = useCallback(() => {
    const bonuses = getActiveBonuses(activeSynergies);
    simulate(slots, bonuses.totalHpBonus, bonuses.totalAttackBonus);
  }, [slots, activeSynergies, simulate]);

  const handleShare = useCallback(() => {
    clearShare();
    shareBuild(getTeamComp());
  }, [shareBuild, getTeamComp, clearShare]);

  const hasUnits = slots.some((s) => s.unit !== null);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Team Builder</h1>
        <p className="text-muted-foreground">
          Drag units onto the 2×3 grid to build your team composition.
        </p>
      </div>

      <BuilderToolbar
        buildName={buildName}
        onNameChange={setBuildName}
        onClear={clearTeam}
        onShare={handleShare}
        isSharing={isSharing}
        shareUrl={shareUrl}
      />

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Unit Palette (left sidebar) */}
          <div className="order-2 lg:order-1 lg:col-span-3">
            <UnitPalette units={units} />
          </div>

          {/* Builder Grid (center) */}
          <div className="order-1 space-y-4 lg:order-2 lg:col-span-5">
            <GodSelector gods={gods} selectedGod={selectedGod} onSelect={setGod} />
            <BuilderGrid slots={slots} onRemove={removeUnit} />
          </div>

          {/* Right panel: Synergies + Simulation */}
          <div className="order-3 space-y-4 lg:col-span-4">
            <SynergyPanel synergies={activeSynergies} />
            <Separator />
            <SimulationPanel
              result={result}
              isSimulating={isSimulating}
              onSimulate={handleSimulate}
              hasUnits={hasUnits}
            />
          </div>
        </div>
      </DndContext>
    </div>
  );
}
