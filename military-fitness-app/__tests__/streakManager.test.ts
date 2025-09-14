import {
  updateStreak,
  getStreakStatus,
  calculateStreakBonus,
  getWeekStartDate,
  StreakData,
} from '../lib/algorithms/streakManager';

describe('Streak Manager', () => {
  const baseStreakData: StreakData = {
    currentStreak: 5,
    longestStreak: 10,
    lastCompletedDate: '2024-01-10',
    graceUsed: false,
    weekStartDate: '2024-01-08', // Monday
  };

  describe('updateStreak', () => {
    it('should increment streak for consecutive day completion', () => {
      const result = updateStreak(baseStreakData, '2024-01-11', 1);

      expect(result.newStreak).toBe(6);
      expect(result.streakBroken).toBe(false);
      expect(result.graceUsed).toBe(false);
      expect(result.daysSinceLastCompleted).toBe(1);
    });

    it('should not change streak for same-day completion', () => {
      const result = updateStreak(baseStreakData, '2024-01-10', 1);

      expect(result.newStreak).toBe(5);
      expect(result.streakBroken).toBe(false);
      expect(result.daysSinceLastCompleted).toBe(0);
    });

    it('should use grace day for one-day miss', () => {
      const result = updateStreak(baseStreakData, '2024-01-12', 1); // Skip Jan 11

      expect(result.newStreak).toBe(6);
      expect(result.streakBroken).toBe(false);
      expect(result.graceUsed).toBe(true);
      expect(result.daysSinceLastCompleted).toBe(2);
    });

    it('should break streak if grace already used', () => {
      const streakDataWithGraceUsed: StreakData = {
        ...baseStreakData,
        graceUsed: true,
      };

      const result = updateStreak(streakDataWithGraceUsed, '2024-01-12', 1);

      expect(result.newStreak).toBe(1);
      expect(result.streakBroken).toBe(true);
      expect(result.graceUsed).toBe(false);
    });

    it('should break streak for missing more than one day', () => {
      const result = updateStreak(baseStreakData, '2024-01-13', 1); // Skip 2 days

      expect(result.newStreak).toBe(1);
      expect(result.streakBroken).toBe(true);
      expect(result.graceUsed).toBe(false);
      expect(result.daysSinceLastCompleted).toBe(3);
    });

    it('should start streak at 1 for first-time user', () => {
      const firstTimeData: StreakData = {
        ...baseStreakData,
        lastCompletedDate: null,
      };

      const result = updateStreak(firstTimeData, '2024-01-15', 1);

      expect(result.newStreak).toBe(1);
      expect(result.streakBroken).toBe(false);
      expect(result.graceUsed).toBe(false);
    });
  });

  describe('getStreakStatus', () => {
    it('should return safe status for current streak', () => {
      const status = getStreakStatus(baseStreakData, '2024-01-10'); // Same day

      expect(status.status).toBe('safe');
      expect(status.daysAtRisk).toBe(0);
      expect(status.message).toContain('5 day streak');
    });

    it('should return warning status with grace available', () => {
      const status = getStreakStatus(baseStreakData, '2024-01-12'); // 2 days later

      expect(status.status).toBe('warning');
      expect(status.daysAtRisk).toBe(1);
      expect(status.canUseGrace).toBe(true);
      expect(status.message).toContain('Grace day available');
    });

    it('should return danger status without grace', () => {
      const streakDataWithGraceUsed: StreakData = {
        ...baseStreakData,
        graceUsed: true,
      };

      const status = getStreakStatus(streakDataWithGraceUsed, '2024-01-12');

      expect(status.status).toBe('danger');
      expect(status.daysAtRisk).toBe(1);
      expect(status.canUseGrace).toBe(false);
      expect(status.message).toContain('Streak in danger');
    });

    it('should return broken status for long absence', () => {
      const status = getStreakStatus(baseStreakData, '2024-01-15'); // 5 days later

      expect(status.status).toBe('broken');
      expect(status.daysAtRisk).toBeGreaterThan(2);
      expect(status.canUseGrace).toBe(false);
      expect(status.message).toContain('Streak broken');
    });
  });

  describe('calculateStreakBonus', () => {
    it('should return no bonus for short streaks', () => {
      const bonus = calculateStreakBonus(3);

      expect(bonus.xpBonus).toBe(0);
      expect(bonus.multiplier).toBe(1.0);
      expect(bonus.milestone).toBeNull();
    });

    it('should provide bonus for week-long streak', () => {
      const bonus = calculateStreakBonus(7);

      expect(bonus.xpBonus).toBeGreaterThan(0);
      expect(bonus.multiplier).toBeGreaterThan(1.0);
      expect(bonus.milestone).toBe('Week Warrior');
    });

    it('should scale bonus with streak length', () => {
      const shortBonus = calculateStreakBonus(10);
      const longBonus = calculateStreakBonus(20);

      expect(longBonus.xpBonus).toBeGreaterThan(shortBonus.xpBonus);
      expect(longBonus.multiplier).toBeGreaterThan(shortBonus.multiplier);
    });

    it('should cap bonuses at reasonable limits', () => {
      const hugeBonus = calculateStreakBonus(1000);

      expect(hugeBonus.xpBonus).toBeLessThanOrEqual(100);
      expect(hugeBonus.multiplier).toBeLessThanOrEqual(1.5);
    });

    it('should provide milestone for special streak lengths', () => {
      expect(calculateStreakBonus(30).milestone).toBe('Monthly Master');
      expect(calculateStreakBonus(100).milestone).toBe('Century Soldier');
      expect(calculateStreakBonus(365).milestone).toBe('Year-long Warrior');
    });
  });

  describe('getWeekStartDate', () => {
    it('should return Monday for any day of the week', () => {
      // Test various days
      expect(getWeekStartDate('2024-01-10')).toBe('2024-01-08'); // Wed -> Mon
      expect(getWeekStartDate('2024-01-14')).toBe('2024-01-08'); // Sun -> Mon
      expect(getWeekStartDate('2024-01-08')).toBe('2024-01-08'); // Mon -> Mon
      expect(getWeekStartDate('2024-01-13')).toBe('2024-01-08'); // Sat -> Mon
    });

    it('should handle month boundaries correctly', () => {
      expect(getWeekStartDate('2024-02-01')).toBe('2024-01-29'); // Thu -> previous Mon
    });
  });
});