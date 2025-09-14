import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, UserSettings } from '../database/types';

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  // Actions
  setUser: (user: User) => void;
  updateUserSettings: (settings: Partial<UserSettings>) => void;
  updateUserXP: (xp: number) => void;
  updateStreak: (streak: number) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
}

// Mock user for development
const mockUser: User = {
  id: '1',
  name: 'John "Ranger" Doe',
  email: 'john.doe@military.com',
  rank: 'corporal',
  xp: 2450,
  streak: 12,
  settings: {
    units: 'metric',
    ruckWeightKg: 15,
    notifications: {
      missions: true,
      streaks: true,
      achievements: true,
    },
    theme: 'auto',
  },
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-15T10:30:00Z',
};

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: mockUser, // Start with mock data
      isAuthenticated: true,
      isLoading: false,

      setUser: (user: User) =>
        set({ user, isAuthenticated: true }),

      updateUserSettings: (newSettings: Partial<UserSettings>) =>
        set((state) => ({
          user: state.user ? {
            ...state.user,
            settings: { ...state.user.settings, ...newSettings },
            updatedAt: new Date().toISOString(),
          } : null,
        })),

      updateUserXP: (xp: number) =>
        set((state) => ({
          user: state.user ? {
            ...state.user,
            xp,
            updatedAt: new Date().toISOString(),
          } : null,
        })),

      updateStreak: (streak: number) =>
        set((state) => ({
          user: state.user ? {
            ...state.user,
            streak,
            updatedAt: new Date().toISOString(),
          } : null,
        })),

      logout: () =>
        set({
          user: null,
          isAuthenticated: false,
        }),

      setLoading: (loading: boolean) =>
        set({ isLoading: loading }),
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);