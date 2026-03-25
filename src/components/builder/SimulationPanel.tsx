import type { SimulationResult } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Swords, Shield, Clock, Activity } from 'lucide-react';
import { CombatLog } from './CombatLog';

interface SimulationPanelProps {
  result: SimulationResult | null;
  isSimulating: boolean;
  onSimulate: () => void;
  hasUnits: boolean;
}

export function SimulationPanel({
  result,
  isSimulating,
  onSimulate,
  hasUnits,
}: SimulationPanelProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-1.5 text-sm font-semibold">
          <Activity className="h-4 w-4" />
          Simulation
        </h3>
        <Button
          size="sm"
          onClick={onSimulate}
          disabled={!hasUnits || isSimulating}
          className="h-7 text-xs"
        >
          {isSimulating ? 'Running...' : 'Simulate'}
        </Button>
      </div>

      {result && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-1.5 text-xs">
                <Swords className="h-3.5 w-3.5 text-orange-500" />
                <div>
                  <p className="text-muted-foreground">Total DMG</p>
                  <p className="font-bold">{result.totalDamageDealt}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <Shield className="h-3.5 w-3.5 text-blue-500" />
                <div>
                  <p className="text-muted-foreground">Survive</p>
                  <p className="font-bold">{result.survivabilityScore}%</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <Activity className="h-3.5 w-3.5 text-green-500" />
                <div>
                  <p className="text-muted-foreground">DPS</p>
                  <p className="font-bold">{result.dpsScore}/round</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <Clock className="h-3.5 w-3.5 text-purple-500" />
                <div>
                  <p className="text-muted-foreground">Rounds</p>
                  <p className="font-bold">{result.totalRounds}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-1.5">
              <Badge variant={result.unitsRemaining > 0 ? 'default' : 'destructive'}>
                {result.unitsRemaining} units alive
              </Badge>
              <Badge variant={result.survivabilityScore >= 50 ? 'default' : 'destructive'}>
                {result.survivabilityScore >= 50 ? 'WIN' : 'LOSS'}
              </Badge>
            </div>

            <Separator />
            <CombatLog events={result.combatLog} />
          </CardContent>
        </Card>
      )}

      {!result && !isSimulating && (
        <p className="text-muted-foreground py-2 text-center text-xs">
          Place units and click Simulate to run combat
        </p>
      )}
    </div>
  );
}
