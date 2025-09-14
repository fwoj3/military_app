import {
  generateDailyMissions,
  calculateMissionXP,
  calculateRankProgression,
  MissionConfig,
} from '../lib/algorithms/missionGenerator';

describe('Mission Generator', () => {
  const mockConfig: MissionConfig = {
    userId: 'test-user-1',
    userLevel: 'intermediate',
    preferences: {
      focusAreas: ['pushups', 'ruck', 'core'],
      availableDays: 5,
      sessionDuration: 45,
      equipment: ['backpack'],
    },
    currentStreak: 10,
    lastAssessment: {
      pushups2Min: 35,
      plankTime: 120,
      run1kmTime: 360,
    },
  };

  describe('generateDailyMissions', () => {
    it('should generate missions for a weekday', () => {
      const monday = '2024-01-15'; // Monday
      const missions = generateDailyMissions(mockConfig, monday);

      expect(missions).toHaveLength(2); // Monday should have pushups and core
      expect(missions[0].type).toBe('pushups');
      expect(missions[1].type).toBe('core');
      expect(missions[0].userId).toBe(mockConfig.userId);
      expect(missions[0].date).toBe(monday);
    });

    it('should generate ruck mission for Tuesday', () => {
      const tuesday = '2024-01-16'; // Tuesday
      const missions = generateDailyMissions(mockConfig, tuesday);

      expect(missions).toHaveLength(1);
      expect(missions[0].type).toBe('ruck');
      expect(missions[0].load).toBeDefined();
      expect(missions[0].load).toBeGreaterThan(0);
    });

    it('should generate no missions for Sunday (rest day)', () => {
      const sunday = '2024-01-14'; // Sunday
      const missions = generateDailyMissions(mockConfig, sunday);

      expect(missions).toHaveLength(0);
    });

    it('should scale targets based on user level', () => {
      const beginnerConfig: MissionConfig = {
        ...mockConfig,
        userLevel: 'beginner',
      };

      const advancedConfig: MissionConfig = {
        ...mockConfig,
        userLevel: 'advanced',
      };

      const date = '2024-01-15'; // Monday
      const beginnerMissions = generateDailyMissions(beginnerConfig, date);
      const advancedMissions = generateDailyMissions(advancedConfig, date);

      // Advanced should have higher targets than beginner
      const beginnerPushups = beginnerMissions.find(m => m.type === 'pushups');
      const advancedPushups = advancedMissions.find(m => m.type === 'pushups');

      expect(beginnerPushups?.target).toBeLessThan(advancedPushups?.target || 0);
    });
  });

  describe('calculateMissionXP', () => {
    it('should calculate base XP for completing a mission at target', () => {
      const xp = calculateMissionXP('pushups', 30, 30, 'intermediate');
      expect(xp).toBeGreaterThan(0);
      expect(xp).toBe(48); // 40 * 1.2 (intermediate multiplier)
    });

    it('should give bonus XP for exceeding target', () => {
      const baseXP = calculateMissionXP('pushups', 30, 30, 'intermediate');
      const bonusXP = calculateMissionXP('pushups', 30, 45, 'intermediate'); // 50% over target

      expect(bonusXP).toBeGreaterThan(baseXP);
    });

    it('should scale XP based on user level', () => {
      const beginnerXP = calculateMissionXP('pushups', 30, 30, 'beginner');
      const intermediateXP = calculateMissionXP('pushups', 30, 30, 'intermediate');
      const advancedXP = calculateMissionXP('pushups', 30, 30, 'advanced');

      expect(beginnerXP).toBeLessThan(intermediateXP);
      expect(intermediateXP).toBeLessThan(advancedXP);
    });

    it('should cap performance bonus at 2x target', () => {
      const normalBonus = calculateMissionXP('pushups', 30, 45, 'intermediate'); // 1.5x
      const capBonus = calculateMissionXP('pushups', 30, 120, 'intermediate'); // 4x (should cap at 2x)

      // The 4x performance should not give 4x the bonus
      expect(capBonus).toBeLessThan(normalBonus * 2.5);
    });
  });

  describe('calculateRankProgression', () => {
    it('should return recruit rank for low XP', () => {
      const progression = calculateRankProgression(100);

      expect(progression.currentRank).toBe('recruit');
      expect(progression.nextRank).toBe('private');
      expect(progression.xpNeeded).toBeGreaterThan(0);
      expect(progression.progressToNext).toBeGreaterThan(0);
    });

    it('should return private rank for medium XP', () => {
      const progression = calculateRankProgression(800);

      expect(progression.currentRank).toBe('private');
      expect(progression.nextRank).toBe('corporal');
    });

    it('should return colonel for very high XP', () => {
      const progression = calculateRankProgression(50000);

      expect(progression.currentRank).toBe('colonel');
      expect(progression.nextRank).toBe('Max Rank');
      expect(progression.xpNeeded).toBe(0);
      expect(progression.progressToNext).toBe(100);
    });

    it('should calculate correct progress percentage', () => {
      const progression = calculateRankProgression(750); // Mid-private range

      expect(progression.progressToNext).toBeGreaterThan(0);
      expect(progression.progressToNext).toBeLessThan(100);
    });
  });
});