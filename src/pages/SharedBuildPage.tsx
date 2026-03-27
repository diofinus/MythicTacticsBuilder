import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router';
import { useBuildShareStore } from '@/stores/useBuildShareStore';
import { fetchBuildComments, createBuildComment } from '@/lib/api';
import type { BuildComment } from '@/types';
import { BuilderGrid } from '@/components/builder/BuilderGrid';
import { VoteButtons } from '@/components/builds/VoteButtons';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Crown, Star, MessageSquare, Send } from 'lucide-react';

function CommentSection({ buildId }: { buildId: string }) {
  const [comments, setComments] = useState<BuildComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [authorName, setAuthorName] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchBuildComments(buildId)
      .then(setComments)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [buildId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = authorName.trim();
    const trimmedContent = content.trim();
    if (!trimmedName || !trimmedContent) return;

    setSubmitting(true);
    try {
      const comment = await createBuildComment(buildId, trimmedName, trimmedContent);
      setComments((prev) => [...prev, comment]);
      setContent('');
    } catch {
      // Silently fail
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="flex items-center gap-2 text-lg font-semibold">
        <MessageSquare className="h-5 w-5" />
        Discussion ({comments.length})
      </h2>

      {/* Comment form */}
      <form onSubmit={handleSubmit} className="space-y-2">
        <Input
          placeholder="Your name"
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          className="max-w-xs"
        />
        <div className="flex gap-2">
          <Input
            placeholder="Add a comment..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="flex-1"
          />
          <Button
            type="submit"
            size="sm"
            disabled={submitting || !authorName.trim() || !content.trim()}
            className="h-9"
          >
            <Send className="mr-1.5 h-3.5 w-3.5" />
            {submitting ? 'Posting...' : 'Post'}
          </Button>
        </div>
      </form>

      {/* Comments list */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-16" />
          ))}
        </div>
      ) : comments.length === 0 ? (
        <p className="text-muted-foreground py-4 text-center text-sm">
          No comments yet. Be the first to share your thoughts!
        </p>
      ) : (
        <div className="space-y-3">
          {comments.map((comment) => (
            <Card key={comment.id}>
              <CardHeader className="px-4 pt-3 pb-1">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium">{comment.authorName}</CardTitle>
                  <span className="text-muted-foreground text-xs">
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="px-4 pt-0 pb-3">
                <p className="text-sm">{comment.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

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
        <Link to="/builds" className={cn(buttonVariants({ variant: 'outline' }))}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Builds
        </Link>
      </div>
    );
  }

  const { teamData } = loadedBuild;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center gap-3">
        <Link to="/builds" className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }))}>
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            {loadedBuild.isRecommended && (
              <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
            )}
            <h1 className="text-2xl font-bold">{teamData.name}</h1>
            <Badge variant="secondary" className="text-xs">
              #{loadedBuild.id}
            </Badge>
          </div>
          {loadedBuild.authorName && (
            <p className="text-muted-foreground text-sm">by {loadedBuild.authorName}</p>
          )}
        </div>
      </div>

      {/* Votes */}
      <div className="flex items-center gap-4">
        <VoteButtons
          buildId={loadedBuild.id}
          upvotes={loadedBuild.upvotes}
          downvotes={loadedBuild.downvotes}
        />
        {loadedBuild.isRecommended && (
          <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200">
            Recommended
          </Badge>
        )}
      </div>

      {loadedBuild.description && (
        <p className="text-muted-foreground">{loadedBuild.description}</p>
      )}

      {teamData.god && (
        <div className="flex items-center gap-2">
          <Crown className="text-primary h-4 w-4" />
          <span className="font-medium">{teamData.god.name}</span>
          <Badge variant="outline">{teamData.god.synergyFaction}</Badge>
        </div>
      )}

      <BuilderGrid slots={teamData.slots} onRemove={() => {}} />

      {/* Discussion */}
      <CommentSection buildId={loadedBuild.id} />
    </div>
  );
}
