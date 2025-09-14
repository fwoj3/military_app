import { create } from 'zustand';
import { Mission, MissionType } from '../database/types';

interface MissionState {
  missions: Mission[];
  todayMissions: Mission[];
  isLoading: boolean;
  activeMission: Mission | null;

  // Actions
  setMissions: (missions: Mission[]) => void;
  addMission: (mission: Mission) => void;
  updateMission: (missionId: string, updates: Partial<Mission>) => void;
  completeMission: (missionId: string, score?: number, duration?: number) => void;
  setActiveMission: (mission: Mission | null) => void;
  getTodayMissions: () => Mission[];
  setLoading: (loading: boolean) => void;
}

// Mock missions for development
const mockMissions: Mission[] = [
  {
    id: '1',
    userId: '1',
    date: new Date().toISOString().split('T')[0],
    type: 'pushups',
    target: 50,
    unit: 'reps',
    completed: false,
    penalties: 0,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    userId: '1',
    date: new Date().toISOString().split('T')[0],
    type: 'ruck',
    target: 5000,
    unit: 'meters',
    load: 15,
    completed: false,
    penalties: 0,
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    userId: '1',
    date: new Date().toISOString().split('T')[0],
    type: 'plank',
    target: 120,
    unit: 'seconds',
    completed: true,
    score: 125,
    duration: 125,
    penalties: 0,
    createdAt: new Date().toISOString(),
    completedAt: new Date().toISOString(),
  },
];

export const useMissionStore = create<MissionState>((set, get) => ({
  missions: mockMissions,
  todayMissions: mockMissions,
  isLoading: false,
  activeMission: null,

  setMissions: (missions: Mission[]) =>
    set({ missions }),

  addMission: (mission: Mission) =>
    set((state) => ({
      missions: [...state.missions, mission],
    })),

  updateMission: (missionId: string, updates: Partial<Mission>) =>
    set((state) => ({
      missions: state.missions.map((mission) =>
        mission.id === missionId
          ? { ...mission, ...updates }
          : mission
      ),
    })),

  completeMission: (missionId: string, score?: number, duration?: number) =>
    set((state) => ({
      missions: state.missions.map((mission) =>
        mission.id === missionId
          ? {
              ...mission,
              completed: true,
              score,
              duration,
              completedAt: new Date().toISOString(),
            }
          : mission
      ),
      activeMission: state.activeMission?.id === missionId ? null : state.activeMission,
    })),

  setActiveMission: (mission: Mission | null) =>
    set({ activeMission: mission }),

  getTodayMissions: () => {
    const today = new Date().toISOString().split('T')[0];
    const { missions } = get();
    const todayMissions = missions.filter(mission => mission.date === today);
    set({ todayMissions });
    return todayMissions;
  },

  setLoading: (loading: boolean) =>
    set({ isLoading: loading }),
}));