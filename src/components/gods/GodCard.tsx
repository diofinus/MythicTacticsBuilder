import type { God } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface GodCardProps {
  god: God;
  onClick?: () => void;
}

export function GodCard({ god, onClick }: GodCardProps) {
  return (
    <Card
      onClick={onClick}
      className="hover:border-primary/50 h-full cursor-pointer transition-colors"
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <CardTitle className="text-base">{god.name}</CardTitle>
          <Badge variant="outline">{god.synergyFaction}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-sm">{god.skill}</p>
      </CardContent>
    </Card>
  );
}
