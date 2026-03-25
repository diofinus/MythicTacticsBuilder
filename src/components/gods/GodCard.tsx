import type { God } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const TYPE_COLORS: Record<string, string> = {
  Offensive: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  Defensive: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  Utility: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
};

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
          <Badge className={TYPE_COLORS[god.type]}>{god.type}</Badge>
        </div>
        <Badge variant="outline" className="w-fit">
          {god.synergyFaction}
        </Badge>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-sm">{god.skill}</p>
      </CardContent>
    </Card>
  );
}
