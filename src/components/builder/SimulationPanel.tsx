import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Activity, Construction } from 'lucide-react';

export function SimulationPanel() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-1.5 text-sm font-semibold">
          <Activity className="h-4 w-4" />
          Simulation
        </h3>
        <Badge variant="outline" className="text-xs">
          Coming Soon
        </Badge>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Construction className="h-4 w-4" />
            Under Development
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-xs">
            Combat simulation is currently being built. Stay tuned!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
