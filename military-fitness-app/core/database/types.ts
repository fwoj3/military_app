export interface User {
  id: string;
  name: string;
  email: string;
  rank: string;
  xp: number;
  streak: number;
  settings: UserSettings;
  createdAt: string;
  updatedAt: string;
}

export interface UserSettings {
  units: 'metric' | 'imperial';
  ruckWeightKg: number;
  notifications: {
    missions: boolean;
    streaks: boolean;
    achievements: boolean;
  };
  theme: 'light' | 'dark' | 'auto';
}

export interface Mission {
  id: string;
  userId: string;
  date: string;
  type: MissionType;
  target: number;
  unit: string;
  load?: number;
  completed: boolean;
  score?: number;
  penalties: number;
  duration?: number;
  createdAt: string;
  completedAt?: string;
}

export type MissionType = 'pushups' | 'sprints' | 'ruck' | 'strength' | 'intervals' | 'core' | 'plank';

export interface RuckSession {
  id: string;
  userId: string;
  date: string;
  distanceM: number;
  durationS: number;
  elevationM: number;
  packWeightKg: number;
  avgPaceMinPerKm: number;
  gpsTrack?: string; // polyline or JSON
  completed: boolean;
  createdAt: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  criteria: string;
  icon: string;
  category: BadgeCategory;
  xpReward: number;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
}

export type BadgeCategory = 'endurance' | 'strength' | 'consistency' | 'achievement' | 'special';

export interface UserBadge {
  id: string;
  userId: string;
  badgeId: string;
  earnedAt: string;
  progress?: number;
}

export interface Rank {
  id: string;
  name: string;
  minXp: number;
  maxXp: number | null;
  icon: string;
  benefits: string[];
}

export interface Club {
  id: string;
  name: string;
  code: string;
  description: string;
  membersCount: number;
  isPrivate: boolean;
  maxMembers: number;
  createdAt: string;
}

export interface ClubMembership {
  id: string;
  userId: string;
  clubId: string;
  role: 'member' | 'admin' | 'owner';
  joinedAt: string;
}

export interface LeaderboardEntry {
  userId: string;
  userName: string;
  userRank: string;
  xpWeek: number;
  xpAll: number;
  streak: number;
  clubId?: string;
}

export interface WorkoutExercise {
  id: string;
  name: string;
  category: MissionType;
  description: string;
  instructions: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  targetMuscles: string[];
  equipment: string[];
  scalingOptions: {
    easier: string;
    harder: string;
  };
}