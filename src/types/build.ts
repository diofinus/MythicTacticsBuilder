import type { TeamComp } from './team';

export interface SharedBuild {
  id: string;
  teamData: TeamComp;
  authorName?: string;
  description?: string;
  isRecommended: boolean;
  upvotes: number;
  downvotes: number;
  createdAt: string;
}

export interface BuildComment {
  id: string;
  buildId: string;
  authorName: string;
  content: string;
  createdAt: string;
}
