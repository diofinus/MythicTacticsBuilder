import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { fetchRecentBuilds, fetchRecommendedBuilds } from '@/lib/api';
import type { SharedBuild } from '@/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { VoteButtons } from '@/components/builds/VoteButtons';
import { Search, Crown, Users, Star } from 'lucide-react';

function BuildCard({
  build,
  onClick,
}: {
  build: SharedBuild;
  onClick: () => void;
}) {
  const unitCount = build.teamData.slots.filter((s) => s.unit).length;

  return (
    <Card
      className="cursor-pointer transition-colors hover:border-primary/50"
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {build.isRecommended && <Star className="h-4 w-4 fill-amber-400 text-amber-400" />}
            <CardTitle className="text-base">
              {build.teamData.name || 'Untitled Build'}
            </CardTitle>
          </div>
          <Badge variant="secondary" className="shrink-0 text-xs">
            {build.id}
          </Badge>
        </div>
        {build.authorName && (
          <p className="text-muted-foreground text-xs">by {build.authorName}</p>
        )}
      </CardHeader>
      <CardContent className="space-y-2">
        {build.description && (
          <p className="text-muted-foreground line-clamp-2 text-sm">{build.description}</p>
        )}
        <div className="flex items-center gap-3 text-xs">
          {build.teamData.god && (
            <span className="flex items-center gap-1">
              <Crown className="h-3 w-3" />
              {build.teamData.god.name}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            {unitCount} unit{unitCount !== 1 ? 's' : ''}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-muted-foreground text-xs">
            {new Date(build.createdAt).toLocaleDateString()}
          </p>
          <VoteButtons
            buildId={build.id}
            upvotes={build.upvotes}
            downvotes={build.downvotes}
          />
        </div>
      </CardContent>
    </Card>
  );
}

export function BuildsPage() {
  const navigate = useNavigate();
  const [searchId, setSearchId] = useState('');
  const [recommended, setRecommended] = useState<SharedBuild[]>([]);
  const [community, setCommunity] = useState<SharedBuild[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchRecommendedBuilds(), fetchRecentBuilds(30)])
      .then(([rec, comm]) => {
        setRecommended(rec);
        setCommunity(comm);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const id = searchId.trim();
    if (id) navigate(`/build/${encodeURIComponent(id)}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Builds</h1>
        <p className="text-muted-foreground">
          Search for a build by ID, browse recommended compositions, or check out community builds.
        </p>
      </div>

      {/* Search by Build ID */}
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
          <Input
            placeholder="Enter build ID..."
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button type="submit" disabled={!searchId.trim()}>
          Search
        </Button>
      </form>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-44" />
          ))}
        </div>
      ) : (
        <>
          {/* Recommended Builds */}
          {recommended.length > 0 && (
            <div>
              <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
                <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                Recommended Builds
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {recommended.map((build) => (
                  <BuildCard
                    key={build.id}
                    build={build}
                    onClick={() => navigate(`/build/${build.id}`)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Community Builds */}
          <div>
            <h2 className="mb-3 text-lg font-semibold">Community Builds</h2>
            {community.length === 0 ? (
              <p className="text-muted-foreground py-8 text-center">
                No community builds yet. Share a build from the Builder to see it here!
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {community.map((build) => (
                  <BuildCard
                    key={build.id}
                    build={build}
                    onClick={() => navigate(`/build/${build.id}`)}
                  />
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
