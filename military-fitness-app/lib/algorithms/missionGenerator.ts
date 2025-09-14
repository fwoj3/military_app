import { Mission, MissionType, WorkoutExercise } from '../../core/database/types';

export interface MissionConfig {
  userId: string;
  userLevel: 'beginner' | 'intermediate' | 'advanced';
  preferences: {
    focusAreas: MissionType[];
    availableDays: number; // days per week
    sessionDuration: number; // minutes
    equipment: string[];
  };
  currentStreak: number;
  lastAssessment: {
    pushups2Min: number;
    plankTime: number;
    run1kmTime: number; // seconds
  };
}

export interface WeeklyPlan {
  week: number;
  missions: Mission[];
  totalXP: number;
  focusTheme: string;
}

// Exercise database with scaling
const exerciseDatabase: Record<MissionType, WorkoutExercise[]> = {
  pushups: [
    {
      id: 'pushups-standard',
      name: 'Standard Push-ups',
      category: 'pushups',
      description: 'Classic military push-ups',
      instructions: ['Start in plank', 'Lower to chest level', 'Push back up', 'Maintain straight body'],
      difficulty: 'intermediate',
      targetMuscles: ['chest', 'shoulders', 'triceps', 'core'],
      equipment: [],
      scalingOptions: {
        easier: 'Knee push-ups or incline push-ups',
        harder: 'Diamond push-ups or weighted push-ups',
      },
    },
  ],
  sprints: [
    {
      id: 'sprints-intervals',
      name: 'Sprint Intervals',
      category: 'sprints',
      description: 'High-intensity sprint training',
      instructions: ['Warm up 5 min', 'Sprint max effort', 'Recover between reps', 'Cool down'],
      difficulty: 'intermediate',
      targetMuscles: ['legs', 'cardiovascular'],
      equipment: [],
      scalingOptions: {
        easier: 'Reduce distance or intensity',
        harder: 'Increase distance or reduce rest time',
      },
    },
  ],
  ruck: [
    {
      id: 'ruck-march',
      name: 'Ruck March',
      category: 'ruck',
      description: 'Military-style weighted walk',
      instructions: ['Load pack properly', 'Maintain steady pace', 'Keep good posture', 'Track distance'],
      difficulty: 'intermediate',
      targetMuscles: ['legs', 'core', 'back'],
      equipment: ['backpack', 'weight plates'],
      scalingOptions: {
        easier: 'Reduce weight or distance',
        harder: 'Increase weight, distance, or pace',
      },
    },
  ],
  strength: [
    {
      id: 'bodyweight-strength',
      name: 'Bodyweight Strength',
      category: 'strength',
      description: 'Functional strength training',
      instructions: ['Full body warm-up', 'Control each rep', 'Focus on form', 'Progressive overload'],
      difficulty: 'intermediate',
      targetMuscles: ['full body'],
      equipment: [],
      scalingOptions: {
        easier: 'Reduce reps or easier variations',
        harder: 'Add resistance or advanced variations',
      },
    },
  ],
  intervals: [
    {
      id: 'hiit-intervals',
      name: 'HIIT Intervals',
      category: 'intervals',
      description: 'High-intensity interval training',
      instructions: ['Warm up properly', 'Work at 80-90% max effort', 'Active recovery', 'Track heart rate'],
      difficulty: 'advanced',
      targetMuscles: ['cardiovascular', 'full body'],
      equipment: [],
      scalingOptions: {
        easier: 'Longer rest periods or lower intensity',
        harder: 'Shorter rest or higher intensity',
      },
    },
  ],
  core: [
    {
      id: 'core-circuit',
      name: 'Core Circuit',
      category: 'core',
      description: 'Comprehensive core strengthening',
      instructions: ['Engage core throughout', 'Control breathing', 'Maintain alignment', 'Progress gradually'],
      difficulty: 'intermediate',
      targetMuscles: ['core', 'abs', 'obliques'],
      equipment: [],
      scalingOptions: {
        easier: 'Hold positions shorter or fewer reps',
        harder: 'Add weight or increase hold time',
      },
    },
  ],
  plank: [
    {
      id: 'plank-hold',
      name: 'Plank Hold',
      category: 'plank',
      description: 'Static core strength exercise',
      instructions: ['Forearm plank position', 'Straight body line', 'Engage core and glutes', 'Breathe normally'],
      difficulty: 'beginner',
      targetMuscles: ['core', 'shoulders'],
      equipment: [],
      scalingOptions: {
        easier: 'Knee plank or shorter duration',
        harder: 'Add weight or single-arm variations',
      },
    },
  ],
};

// Difficulty scaling based on user level and assessment
const getDifficultyMultiplier = (
  userLevel: 'beginner' | 'intermediate' | 'advanced',
  missionType: MissionType,
  assessment: MissionConfig['lastAssessment']
): number => {
  const baseMultipliers = {
    beginner: 0.6,
    intermediate: 1.0,
    advanced: 1.4,
  };

  // Adjust based on specific performance in assessments
  let adjustedMultiplier = baseMultipliers[userLevel];

  switch (missionType) {
    case 'pushups':
      if (assessment.pushups2Min > 50) adjustedMultiplier *= 1.2;
      else if (assessment.pushups2Min < 20) adjustedMultiplier *= 0.8;
      break;
    case 'plank':
      if (assessment.plankTime > 180) adjustedMultiplier *= 1.2;
      else if (assessment.plankTime < 60) adjustedMultiplier *= 0.8;
      break;
    case 'sprints':
    case 'intervals':
      if (assessment.run1kmTime < 300) adjustedMultiplier *= 1.2;
      else if (assessment.run1kmTime > 480) adjustedMultiplier *= 0.8;
      break;
  }

  return adjustedMultiplier;
};

// Generate target values based on mission type and difficulty
const generateMissionTarget = (
  missionType: MissionType,
  config: MissionConfig,
  weekNumber: number
): { target: number; unit: string; load?: number } => {
  const difficultyMultiplier = getDifficultyMultiplier(
    config.userLevel,
    missionType,
    config.lastAssessment
  );

  // Progressive overload - increase targets over weeks
  const progressionMultiplier = 1 + (weekNumber - 1) * 0.1;
  const finalMultiplier = difficultyMultiplier * progressionMultiplier;

  const baseMissionTargets: Record<MissionType, { target: number; unit: string; load?: number }> = {
    pushups: { target: Math.round(30 * finalMultiplier), unit: 'reps' },
    sprints: { target: Math.round(200 * finalMultiplier), unit: 'meters' },
    ruck: {
      target: Math.round(3000 * finalMultiplier),
      unit: 'meters',
      load: config.userLevel === 'beginner' ? 10 : config.userLevel === 'intermediate' ? 15 : 20,
    },
    strength: { target: Math.round(20 * finalMultiplier), unit: 'reps' },
    intervals: { target: Math.round(8 * finalMultiplier), unit: 'rounds' },
    core: { target: Math.round(15 * finalMultiplier), unit: 'reps' },
    plank: { target: Math.round(60 * finalMultiplier), unit: 'seconds' },
  };

  return baseMissionTargets[missionType];
};

// Calculate XP reward based on mission difficulty and performance
export const calculateMissionXP = (
  missionType: MissionType,
  target: number,
  score: number,
  userLevel: 'beginner' | 'intermediate' | 'advanced'
): number => {
  const baseXP: Record<MissionType, number> = {
    pushups: 40,
    sprints: 60,
    ruck: 80,
    strength: 50,
    intervals: 70,
    core: 45,
    plank: 35,
  };

  const levelMultiplier = {
    beginner: 1.0,
    intermediate: 1.2,
    advanced: 1.4,
  };

  const performanceRatio = Math.min(score / target, 2.0); // Cap at 2x for exceptional performance
  const performanceBonus = performanceRatio > 1 ? (performanceRatio - 1) * 25 : 0;

  const totalXP = Math.round(
    baseXP[missionType] * levelMultiplier[userLevel] + performanceBonus
  );

  return totalXP;
};

// Generate daily missions
export const generateDailyMissions = (
  config: MissionConfig,
  date: string,
  weekNumber: number = 1
): Mission[] => {
  const missions: Mission[] = [];
  const dayOfWeek = new Date(date).getDay();

  // Mission patterns based on military training principles
  const weeklyPattern: Record<number, MissionType[]> = {
    1: ['pushups', 'core'], // Monday - Upper body focus
    2: ['ruck'], // Tuesday - Endurance
    3: ['strength', 'plank'], // Wednesday - Strength
    4: ['sprints'], // Thursday - Speed/Cardio
    5: ['pushups', 'intervals'], // Friday - Mixed
    6: ['ruck'], // Saturday - Long ruck
    0: [], // Sunday - Rest day
  };

  const todaysMissions = weeklyPattern[dayOfWeek] || [];

  // Filter based on user preferences
  const filteredMissions = todaysMissions.filter(missionType =>
    config.preferences.focusAreas.length === 0 ||
    config.preferences.focusAreas.includes(missionType)
  );

  filteredMissions.forEach((missionType, index) => {
    const missionTarget = generateMissionTarget(missionType, config, weekNumber);

    const mission: Mission = {
      id: `${date}-${missionType}-${index}`,
      userId: config.userId,
      date,
      type: missionType,
      target: missionTarget.target,
      unit: missionTarget.unit,
      load: missionTarget.load,
      completed: false,
      penalties: 0,
      createdAt: new Date().toISOString(),
    };

    missions.push(mission);
  });

  return missions;
};

// Generate a full 8-week program
export const generateTrainingProgram = (config: MissionConfig): WeeklyPlan[] => {
  const program: WeeklyPlan[] = [];

  for (let week = 1; week <= 8; week++) {
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() + (week - 1) * 7);

    const weekMissions: Mission[] = [];
    let totalXP = 0;

    // Generate missions for each day of the week
    for (let day = 0; day < 7; day++) {
      const currentDate = new Date(weekStart);
      currentDate.setDate(weekStart.getDate() + day);
      const dateString = currentDate.toISOString().split('T')[0];

      const dailyMissions = generateDailyMissions(config, dateString, week);
      weekMissions.push(...dailyMissions);

      // Estimate XP for planning
      dailyMissions.forEach(mission => {
        totalXP += calculateMissionXP(
          mission.type,
          mission.target,
          mission.target, // Assume completion for planning
          config.userLevel
        );
      });
    }

    const focusThemes = [
      'Foundation Building',
      'Strength Development',
      'Endurance Focus',
      'Power & Speed',
      'Advanced Training',
      'Peak Performance',
      'Competition Prep',
      'Elite Challenge',
    ];

    program.push({
      week,
      missions: weekMissions,
      totalXP,
      focusTheme: focusThemes[week - 1],
    });
  }

  return program;
};

// Rank progression system
export const calculateRankProgression = (currentXP: number): {
  currentRank: string;
  nextRank: string;
  progressToNext: number;
  xpNeeded: number;
} => {
  const ranks = [
    { name: 'recruit', minXp: 0, maxXp: 499 },
    { name: 'private', minXp: 500, maxXp: 1199 },
    { name: 'corporal', minXp: 1200, maxXp: 2499 },
    { name: 'sergeant', minXp: 2500, maxXp: 4999 },
    { name: 'lieutenant', minXp: 5000, maxXp: 9999 },
    { name: 'captain', minXp: 10000, maxXp: 19999 },
    { name: 'major', minXp: 20000, maxXp: 39999 },
    { name: 'colonel', minXp: 40000, maxXp: null },
  ];

  let currentRank = ranks[ranks.length - 1]; // Default to highest rank
  let nextRankIndex = -1;

  for (let i = 0; i < ranks.length; i++) {
    if (currentXP >= ranks[i].minXp && (ranks[i].maxXp === null || currentXP <= ranks[i].maxXp!)) {
      currentRank = ranks[i];
      nextRankIndex = i + 1;
      break;
    }
  }

  const nextRank = nextRankIndex < ranks.length ? ranks[nextRankIndex] : null;
  const xpNeeded = nextRank ? nextRank.minXp - currentXP : 0;
  const xpInCurrentRank = currentXP - currentRank.minXp;
  const xpRangeForCurrentRank = currentRank.maxXp ? currentRank.maxXp - currentRank.minXp + 1 : 1;
  const progressToNext = nextRank ? (xpInCurrentRank / xpRangeForCurrentRank) * 100 : 100;

  return {
    currentRank: currentRank.name,
    nextRank: nextRank?.name || 'Max Rank',
    progressToNext: Math.min(Math.max(progressToNext, 0), 100),
    xpNeeded,
  };
};