import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2, Share2, Check } from 'lucide-react';

interface BuilderToolbarProps {
  buildName: string;
  onNameChange: (name: string) => void;
  onClear: () => void;
  onShare: () => void;
  isSharing: boolean;
  shareUrl: string | null;
}

export function BuilderToolbar({
  buildName,
  onNameChange,
  onClear,
  onShare,
  isSharing,
  shareUrl,
}: BuilderToolbarProps) {
  return (
    <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center">
      <Input
        value={buildName}
        onChange={(e) => onNameChange(e.target.value)}
        placeholder="Build name..."
        className="h-9 flex-1 text-sm font-medium"
      />
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={onClear} className="h-9">
          <Trash2 className="mr-1.5 h-3.5 w-3.5" />
          Clear
        </Button>
        <Button size="sm" onClick={onShare} disabled={isSharing} className="h-9">
          {shareUrl ? (
            <>
              <Check className="mr-1.5 h-3.5 w-3.5" /> Copied!
            </>
          ) : (
            <>
              <Share2 className="mr-1.5 h-3.5 w-3.5" />
              {isSharing ? 'Sharing...' : 'Share'}
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
