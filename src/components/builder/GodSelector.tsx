import type { God } from '@/types';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select';
import { Crown } from 'lucide-react';

interface GodSelectorProps {
  gods: God[];
  selectedGod: God | null;
  onSelect: (god: God | null) => void;
}

export function GodSelector({ gods, selectedGod, onSelect }: GodSelectorProps) {
  return (
    <div className="space-y-2">
      <label className="text-muted-foreground flex items-center gap-1 text-xs font-semibold tracking-wider uppercase">
        <Crown className="h-3.5 w-3.5" />
        God
      </label>
      <Select
        value={selectedGod?.id ?? 'none'}
        onValueChange={(val) => {
          if (val === 'none') {
            onSelect(null);
          } else {
            const god = gods.find((g) => g.id === val);
            if (god) onSelect(god);
          }
        }}
      >
        <SelectTrigger className="w-full">
          <span>{selectedGod ? `${selectedGod.name} — ${selectedGod.synergyFaction}` : 'No God'}</span>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="none">No God</SelectItem>
          {gods.map((god) => (
            <SelectItem key={god.id} value={god.id}>
              {god.name} — {god.synergyFaction}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {selectedGod && <p className="text-muted-foreground text-xs">{selectedGod.skill}</p>}
    </div>
  );
}
