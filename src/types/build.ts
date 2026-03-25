import type { TeamComp } from './team';

export interface SharedBuild {
  id: string;
  teamData: TeamComp;
  authorName?: string;
  description?: string;
  createdAt: string;
}
