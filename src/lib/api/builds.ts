import { supabase } from '../supabase';
import type { SharedBuild, BuildComment, TeamComp } from '@/types';
import { nanoid } from 'nanoid';

function mapBuildRow(row: Record<string, unknown>): SharedBuild {
  return {
    id: row.id as string,
    teamData: row.team_data as TeamComp,
    authorName: (row.author_name as string) ?? undefined,
    description: (row.description as string) ?? undefined,
    isRecommended: (row.is_recommended as boolean) ?? false,
    upvotes: (row.upvotes as number) ?? 0,
    downvotes: (row.downvotes as number) ?? 0,
    createdAt: row.created_at as string,
  };
}

export async function createSharedBuild(
  teamData: TeamComp,
  authorName?: string,
  description?: string,
): Promise<string> {
  const id = nanoid(10);

  const { error } = await supabase.from('shared_builds').insert({
    id,
    team_data: teamData,
    god_id: teamData.god?.id ?? null,
    author_name: authorName ?? null,
    description: description ?? null,
  });

  if (error) throw error;
  return id;
}

export async function fetchSharedBuild(id: string): Promise<SharedBuild | null> {
  const { data, error } = await supabase.from('shared_builds').select('*').eq('id', id).single();

  if (error) throw error;
  if (!data) return null;

  return mapBuildRow(data);
}

export async function fetchRecentBuilds(limit = 20): Promise<SharedBuild[]> {
  const { data, error } = await supabase
    .from('shared_builds')
    .select('*')
    .eq('is_recommended', false)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) throw error;
  return (data ?? []).map(mapBuildRow);
}

export async function fetchRecommendedBuilds(): Promise<SharedBuild[]> {
  const { data, error } = await supabase
    .from('shared_builds')
    .select('*')
    .eq('is_recommended', true)
    .order('id', { ascending: true });

  if (error) throw error;
  return (data ?? []).map(mapBuildRow);
}

export async function voteBuild(
  id: string,
  direction: 'up' | 'down',
  previousVote: 'up' | 'down' | null,
): Promise<{ upvotes: number; downvotes: number }> {
  // First fetch current counts
  const { data: current, error: fetchError } = await supabase
    .from('shared_builds')
    .select('upvotes, downvotes')
    .eq('id', id)
    .single();

  if (fetchError || !current) throw fetchError ?? new Error('Build not found');

  let upvotes = current.upvotes as number;
  let downvotes = current.downvotes as number;

  // Undo previous vote
  if (previousVote === 'up') upvotes = Math.max(0, upvotes - 1);
  if (previousVote === 'down') downvotes = Math.max(0, downvotes - 1);

  // Apply new vote (if toggling same direction, just undo)
  if (direction !== previousVote) {
    if (direction === 'up') upvotes += 1;
    if (direction === 'down') downvotes += 1;
  }

  const { error: updateError } = await supabase
    .from('shared_builds')
    .update({ upvotes, downvotes })
    .eq('id', id);

  if (updateError) throw updateError;
  return { upvotes, downvotes };
}

export async function fetchBuildComments(buildId: string): Promise<BuildComment[]> {
  const { data, error } = await supabase
    .from('build_comments')
    .select('*')
    .eq('build_id', buildId)
    .order('created_at', { ascending: true });

  if (error) throw error;

  return (data ?? []).map((row) => ({
    id: row.id as string,
    buildId: row.build_id as string,
    authorName: row.author_name as string,
    content: row.content as string,
    createdAt: row.created_at as string,
  }));
}

export async function createBuildComment(
  buildId: string,
  authorName: string,
  content: string,
): Promise<BuildComment> {
  const { data, error } = await supabase
    .from('build_comments')
    .insert({ build_id: buildId, author_name: authorName, content })
    .select()
    .single();

  if (error) throw error;

  return {
    id: data.id as string,
    buildId: data.build_id as string,
    authorName: data.author_name as string,
    content: data.content as string,
    createdAt: data.created_at as string,
  };
}
