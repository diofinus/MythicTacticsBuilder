const STORAGE_KEY = 'mtb-votes';

type VoteMap = Record<string, 'up' | 'down'>;

function getVoteMap(): VoteMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as VoteMap) : {};
  } catch {
    return {};
  }
}

export function getVote(buildId: string): 'up' | 'down' | null {
  return getVoteMap()[buildId] ?? null;
}

export function setVote(buildId: string, direction: 'up' | 'down' | null): void {
  const map = getVoteMap();
  if (direction) {
    map[buildId] = direction;
  } else {
    delete map[buildId];
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
}
