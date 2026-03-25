import type { God } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface GodDetailProps {
  god: God | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function GodDetail({ god, open, onOpenChange }: GodDetailProps) {
  if (!god) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">{god.name}</DialogTitle>
          <DialogDescription className="flex flex-wrap gap-1.5">
            <Badge>{god.type}</Badge>
            <Badge variant="outline">{god.synergyFaction}</Badge>
          </DialogDescription>
        </DialogHeader>

        <Separator />

        <div className="space-y-3">
          <div>
            <h4 className="mb-1 text-sm font-semibold">Skill</h4>
            <p className="text-muted-foreground bg-muted rounded-lg p-3 text-sm">{god.skill}</p>
          </div>
          <div>
            <h4 className="mb-1 text-sm font-semibold">Synergy Faction</h4>
            <p className="text-muted-foreground text-sm">
              This god counts as +1 toward <strong>{god.synergyFaction}</strong> synergy.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
