import { useState } from 'react';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { voteBuild } from '@/lib/api';
import { getVote, setVote } from '@/lib/votes';
import { cn } from '@/lib/utils';

interface VoteButtonsProps {
  buildId: string;
  upvotes: number;
  downvotes: number;
  onVotesChange?: (upvotes: number, downvotes: number) => void;
}

export function VoteButtons({ buildId, upvotes, downvotes, onVotesChange }: VoteButtonsProps) {
  const [currentVote, setCurrentVote] = useState<'up' | 'down' | null>(() => getVote(buildId));
  const [counts, setCounts] = useState({ upvotes, downvotes });
  const [isVoting, setIsVoting] = useState(false);

  const handleVote = async (direction: 'up' | 'down', e: React.MouseEvent) => {
    e.stopPropagation();
    if (isVoting) return;

    setIsVoting(true);
    const previousVote = currentVote;

    try {
      const result = await voteBuild(buildId, direction, previousVote);
      const newVote = direction === previousVote ? null : direction;

      setCurrentVote(newVote);
      setVote(buildId, newVote);
      setCounts(result);
      onVotesChange?.(result.upvotes, result.downvotes);
    } catch {
      // Silently fail — vote not critical
    } finally {
      setIsVoting(false);
    }
  };

  return (
    <div className="flex items-center gap-1">
      <Button
        variant="ghost"
        size="sm"
        className={cn('h-7 gap-1 px-2 text-xs', currentVote === 'up' && 'text-green-600')}
        onClick={(e) => handleVote('up', e)}
        disabled={isVoting}
      >
        <ThumbsUp className="h-3.5 w-3.5" />
        {counts.upvotes}
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className={cn('h-7 gap-1 px-2 text-xs', currentVote === 'down' && 'text-red-500')}
        onClick={(e) => handleVote('down', e)}
        disabled={isVoting}
      >
        <ThumbsDown className="h-3.5 w-3.5" />
        {counts.downvotes}
      </Button>
    </div>
  );
}
