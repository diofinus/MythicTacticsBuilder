import { useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { useBuildShareStore } from '@/stores/useBuildShareStore';
import { BuilderGrid } from '@/components/builder/BuilderGrid';
import { SynergyPanel } from '@/components/builder/SynergyPanel';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Crown } from 'lucide-react';

export function SharedBuildPage() {
  const { id } = useParams<{ id: string }>();
  const { loadedBuild, isLoading, error, loadSharedBuild } = useBuildShareStore();

  useEffect(() => {
    if (id) loadSharedBuild(id);
  }, [id, loadSharedBuild]);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (error || !loadedBuild) {
    return (
      <div className="space-y-4 py-12 text-center">
        <p className="text-muted-foreground">{error ?? 'Build not found.'}</p>
        <Link to="/builder" className={cn(buttonVariants({ variant: 'outline' }))}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Go to Builder
        </Link>
      </div>
    );
  }

  const { teamData } = loadedBuild;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center gap-3">
        <Link to="/builder" className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }))}>
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold">{teamData.name}</h1>
          {loadedBuild.authorName && (
            <p className="text-muted-foreground text-sm">by {loadedBuild.authorName}</p>
          )}
        </div>
      </div>

      {loadedBuild.description && (
        <p className="text-muted-foreground">{loadedBuild.description}</p>
      )}

      {teamData.god && (
        <div className="flex items-center gap-2">
          <Crown className="text-primary h-4 w-4" />
          <span className="font-medium">{teamData.god.name}</span>
          <Badge variant="outline">{teamData.god.type}</Badge>
          <Badge variant="outline">{teamData.god.synergyFaction}</Badge>
        </div>
      )}

      <BuilderGrid slots={teamData.slots} onRemove={() => {}} />
      <SynergyPanel synergies={teamData.synergies} />
    </div>
  );
}
