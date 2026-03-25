import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { fetchRecentBuilds } from '@/lib/api';
import type { SharedBuild } from '@/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, Crown, Users } from 'lucide-react';

export function BuildsPage() {
  const navigate = useNavigate();
  const [searchId, setSearchId] = useState('');
  const [builds, setBuilds] = useState<SharedBuild[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecentBuilds(30)
      .then(setBuilds)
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
        <h1 className="text-2xl font-bold">Community Builds</h1>
        <p className="text-muted-foreground">
          Search for a build by ID or browse recent community compositions.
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

      {/* Recent Builds */}
      <div>
        <h2 className="mb-3 text-lg font-semibold">Recent Builds</h2>
        {loading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-36" />
            ))}
          </div>
        ) : builds.length === 0 ? (
          <p className="text-muted-foreground py-8 text-center">
            No community builds yet. Share a build from the Builder to see it here!
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {builds.map((build) => {
              const unitCount = build.teamData.slots.filter((s) => s.unit).length;
              return (
                <Card
                  key={build.id}
                  className="cursor-pointer transition-colors hover:border-primary/50"
                  onClick={() => navigate(`/build/${build.id}`)}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-base">
                        {build.teamData.name || 'Untitled Build'}
                      </CardTitle>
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
                      <p className="text-muted-foreground line-clamp-2 text-sm">
                        {build.description}
                      </p>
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
                    <p className="text-muted-foreground text-xs">
                      {new Date(build.createdAt).toLocaleDateString()}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
