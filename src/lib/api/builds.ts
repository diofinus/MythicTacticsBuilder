import { supabase } from '../supabase';
import type { SharedBuild, TeamComp } from '@/types';
import { nanoid } from 'nanoid';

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

  return {
    id: data.id,
    teamData: data.team_data as TeamComp,
    authorName: data.author_name ?? undefined,
    description: data.description ?? undefined,
    createdAt: data.created_at,
  };
}

export async function fetchRecentBuilds(limit = 20): Promise<SharedBuild[]> {
  const { data, error } = await supabase
    .from('shared_builds')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) throw error;

  return (data ?? []).map((row) => ({
    id: row.id,
    teamData: row.team_data as TeamComp,
    authorName: row.author_name ?? undefined,
    description: row.description ?? undefined,
    createdAt: row.created_at,
  }));
}
