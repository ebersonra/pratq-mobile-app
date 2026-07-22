import { create } from 'zustand';
import type { GamificationProfile } from '../domain/types';

interface ProfileState {
  profile: (GamificationProfile & { xpToday: number }) | null;
  streakAtRisk: boolean;
  setProfile: (p: GamificationProfile & { xpToday: number }) => void;
  setStreakAtRisk: (v: boolean) => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
  profile: null,
  streakAtRisk: false,
  setProfile: (profile) => set({ profile }),
  setStreakAtRisk: (streakAtRisk) => set({ streakAtRisk }),
}));
