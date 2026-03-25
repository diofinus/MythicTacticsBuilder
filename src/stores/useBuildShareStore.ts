import { create } from 'zustand';
import type { TeamComp, SharedBuild } from '@/types';
import { createSharedBuild, fetchSharedBuild } from '@/lib/api';

interface BuildShareStoreState {
  shareUrl: string | null;
  isSharing: boolean;
  loadedBuild: SharedBuild | null;
  isLoading: boolean;
  error: string | null;

  shareBuild: (teamComp: TeamComp, authorName?: string, description?: string) => Promise<void>;
  loadSharedBuild: (id: string) => Promise<void>;
  clearShare: () => void;
}

export const useBuildShareStore = create<BuildShareStoreState>((set) => ({
  shareUrl: null,
  isSharing: false,
  loadedBuild: null,
  isLoading: false,
  error: null,

  shareBuild: async (teamComp, authorName, description) => {
    set({ isSharing: true, error: null });
    try {
      const id = await createSharedBuild(teamComp, authorName, description);
      const shareUrl = `${window.location.origin}/build/${id}`;
      set({ shareUrl, isSharing: false });
      await navigator.clipboard.writeText(shareUrl);
    } catch (err) {
      set({ error: (err as Error).message, isSharing: false });
    }
  },

  loadSharedBuild: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const build = await fetchSharedBuild(id);
      set({ loadedBuild: build, isLoading: false });
    } catch (err) {
      set({ error: (err as Error).message, isLoading: false });
    }
  },

  clearShare: () => set({ shareUrl: null }),
}));
