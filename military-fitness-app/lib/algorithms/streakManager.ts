// Streak management system for Military Fitness Bootcamp Challenge

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null;
  graceUsed: boolean; // Grace day used this week
  weekStartDate: string;
}

export interface StreakResult {
  newStreak: number;
  streakBroken: boolean;
  graceUsed: boolean;
  daysSinceLastCompleted: number;
}

// Calculate streak based on mission completion
export const updateStreak = (
  streakData: StreakData,
  completedDate: string,
  missionsCompletedToday: number = 1
): StreakResult => {
  const today = new Date(completedDate);
  const lastCompleted = streakData.lastCompletedDate
    ? new Date(streakData.lastCompletedDate)
    : null;

  // If no missions completed today, don't update streak
  if (missionsCompletedToday === 0) {
    return {
      newStreak: streakData.currentStreak,
      streakBroken: false,
      graceUsed: false,
      daysSinceLastCompleted: lastCompleted
        ? Math.floor((today.getTime() - lastCompleted.getTime()) / (1000 * 60 * 60 * 24))
        : 0,
    };
  }

  // First mission ever
  if (!lastCompleted) {
    return {
      newStreak: 1,
      streakBroken: false,
      graceUsed: false,
      daysSinceLastCompleted: 0,
    };
  }

  const daysSinceLastCompleted = Math.floor(
    (today.getTime() - lastCompleted.getTime()) / (1000 * 60 * 60 * 24)
  );

  // Same day completion (don't increment streak)
  if (daysSinceLastCompleted === 0) {
    return {
      newStreak: streakData.currentStreak,
      streakBroken: false,
      graceUsed: false,
      daysSinceLastCompleted: 0,
    };
  }

  // Consecutive day (increment streak)
  if (daysSinceLastCompleted === 1) {
    return {
      newStreak: streakData.currentStreak + 1,
      streakBroken: false,
      graceUsed: false,
      daysSinceLastCompleted: 1,
    };
  }

  // One day missed - check if grace day is available
  if (daysSinceLastCompleted === 2) {
    const weekStart = new Date(streakData.weekStartDate);
    const isNewWeek = today.getTime() >= weekStart.getTime() + 7 * 24 * 60 * 60 * 1000; // Check if it's a new week

    // Grace day available (either new week or not used this week)
    if (isNewWeek || !streakData.graceUsed) {
      return {
        newStreak: streakData.currentStreak + 1,
        streakBroken: false,
        graceUsed: true,
        daysSinceLastCompleted: 2,
      };
    }
  }

  // Streak broken
  return {
    newStreak: 1, // Reset to 1 (today's completion)
    streakBroken: true,
    graceUsed: false,
    daysSinceLastCompleted: daysSinceLastCompleted,
  };
};

// Get streak status and warnings
export const getStreakStatus = (
  streakData: StreakData,
  currentDate: string = new Date().toISOString().split('T')[0]
): {
  status: 'safe' | 'warning' | 'danger' | 'broken';
  message: string;
  daysAtRisk: number;
  canUseGrace: boolean;
} => {
  if (!streakData.lastCompletedDate) {
    return {
      status: 'safe',
      message: 'Start your streak today!',
      daysAtRisk: 0,
      canUseGrace: false,
    };
  }

  const today = new Date(currentDate);
  const lastCompleted = new Date(streakData.lastCompletedDate);
  const daysSinceLastCompleted = Math.floor(
    (today.getTime() - lastCompleted.getTime()) / (1000 * 60 * 60 * 24)
  );

  const weekStart = new Date(streakData.weekStartDate);
  const isNewWeek = today.getTime() >= weekStart.getTime() + 7 * 24 * 60 * 60 * 1000;
  const graceAvailable = isNewWeek || !streakData.graceUsed;

  // Completed today or yesterday
  if (daysSinceLastCompleted <= 1) {
    return {
      status: 'safe',
      message: `${streakData.currentStreak} day streak! Keep it up!`,
      daysAtRisk: 0,
      canUseGrace: graceAvailable,
    };
  }

  // One day missed, grace available
  if (daysSinceLastCompleted === 2 && graceAvailable) {
    return {
      status: 'warning',
      message: 'Grace day available - complete a mission to save your streak!',
      daysAtRisk: 1,
      canUseGrace: true,
    };
  }

  // One day missed, no grace
  if (daysSinceLastCompleted === 2 && !graceAvailable) {
    return {
      status: 'danger',
      message: 'Streak in danger! Complete a mission today or lose your streak!',
      daysAtRisk: 1,
      canUseGrace: false,
    };
  }

  // Streak broken
  return {
    status: 'broken',
    message: 'Streak broken. Start fresh today!',
    daysAtRisk: daysSinceLastCompleted,
    canUseGrace: false,
  };
};

// Calculate the start of the current week (Monday)
export const getWeekStartDate = (date: string = new Date().toISOString().split('T')[0]): string => {
  const currentDate = new Date(date);
  const dayOfWeek = currentDate.getDay();
  const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek; // Sunday = 0, Monday = 1

  const monday = new Date(currentDate);
  monday.setDate(currentDate.getDate() + mondayOffset);

  return monday.toISOString().split('T')[0];
};

// Reset grace day status for new week
export const resetWeeklyGrace = (
  streakData: StreakData,
  currentDate: string = new Date().toISOString().split('T')[0]
): StreakData => {
  const weekStart = getWeekStartDate(currentDate);
  const currentWeekStart = new Date(streakData.weekStartDate);
  const newWeekStart = new Date(weekStart);

  // If it's a new week, reset grace
  if (newWeekStart > currentWeekStart) {
    return {
      ...streakData,
      graceUsed: false,
      weekStartDate: weekStart,
    };
  }

  return streakData;
};

// Calculate streak rewards/penalties
export const calculateStreakBonus = (streakCount: number): {
  xpBonus: number;
  multiplier: number;
  milestone: string | null;
} => {
  const milestones: Record<number, string> = {
    7: 'Week Warrior',
    14: 'Two Week Titan',
    30: 'Monthly Master',
    60: 'Two Month Maverick',
    100: 'Century Soldier',
    365: 'Year-long Warrior',
  };

  // XP bonus scales with streak length
  let xpBonus = 0;
  let multiplier = 1.0;

  if (streakCount >= 7) {
    xpBonus = Math.min(streakCount * 2, 100); // Cap at 100 bonus XP
    multiplier = 1.0 + Math.min(streakCount * 0.01, 0.5); // Max 50% bonus
  }

  const milestone = milestones[streakCount] || null;

  return {
    xpBonus,
    multiplier,
    milestone,
  };
};

// Apply streak penalty for broken streaks
export const calculateStreakPenalty = (
  previousStreak: number,
  daysMissed: number
): {
  xpPenalty: number;
  penaltyMessage: string;
} => {
  // Penalty based on streak length lost and days missed
  const streakLossPenalty = Math.min(previousStreak * 5, 100); // Max 100 XP penalty
  const daysPenalty = daysMissed * 10; // 10 XP per day missed

  const totalPenalty = Math.min(streakLossPenalty + daysPenalty, 200); // Cap total penalty

  const penaltyMessage = daysMissed === 1
    ? 'Missing one day cost you your streak!'
    : `Missing ${daysMissed} days broke your ${previousStreak}-day streak!`;

  return {
    xpPenalty: totalPenalty,
    penaltyMessage,
  };
};

// Generate streak motivation messages
export const getStreakMotivation = (
  streakCount: number,
  status: 'safe' | 'warning' | 'danger' | 'broken'
): string => {
  const safeMessages = [
    'Outstanding discipline! Keep the momentum going!',
    'Your consistency is building true military character!',
    'Every day counts - you\'re proving your commitment!',
    'Discipline equals freedom. You\'re earning both!',
    'The path to excellence is built one day at a time!',
  ];

  const warningMessages = [
    'Your streak is at risk! One mission can save it!',
    'Don\'t let yesterday\'s miss become today\'s regret!',
    'Grace day available - use it wisely, soldier!',
    'Your streak is counting on today\'s effort!',
    'One mission today keeps your streak alive!',
  ];

  const dangerMessages = [
    'URGENT: Your streak needs immediate action!',
    'Last chance to save your streak - make it count!',
    'Your dedication is being tested. Rise to the challenge!',
    'Don\'t let days of hard work slip away!',
    'This is when champions separate from the rest!',
  ];

  const brokenMessages = [
    'Every expert was once a beginner. Start again!',
    'Setbacks are setups for comebacks. Begin today!',
    'Your new streak starts with this single step!',
    'Champions fall down seven times, get up eight!',
    'Today is Day 1 of your next great streak!',
  ];

  const messageArrays = {
    safe: safeMessages,
    warning: warningMessages,
    danger: dangerMessages,
    broken: brokenMessages,
  };

  const messages = messageArrays[status];
  return messages[Math.floor(Math.random() * messages.length)];
};