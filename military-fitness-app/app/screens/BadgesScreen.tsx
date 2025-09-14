import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from '../../core/theme';
import { useUserStore } from '../../core/store';
import { Badge, BadgeCategory } from '../../core/database/types';
import { ProgressRing, RankChip } from '../../ui/components';

// Mock badges data
const mockBadges: Badge[] = [
  {
    id: '1',
    name: 'First Steps',
    description: 'Complete your first mission',
    criteria: 'Complete 1 mission',
    icon: '🥾',
    category: 'achievement',
    xpReward: 50,
    rarity: 'common',
  },
  {
    id: '2',
    name: 'Century Club',
    description: 'Complete 100 push-ups in a single session',
    criteria: 'Complete 100 push-ups in one mission',
    icon: '💯',
    category: 'strength',
    xpReward: 100,
    rarity: 'uncommon',
  },
  {
    id: '3',
    name: 'Ranger 5K',
    description: 'Complete a 5km ruck march',
    criteria: 'Complete 5000m ruck with pack',
    icon: '🎒',
    category: 'endurance',
    xpReward: 150,
    rarity: 'uncommon',
  },
  {
    id: '4',
    name: 'Week Warrior',
    description: 'Maintain a 7-day streak',
    criteria: 'Achieve 7-day mission streak',
    icon: '🔥',
    category: 'consistency',
    xpReward: 200,
    rarity: 'rare',
  },
  {
    id: '5',
    name: 'Iron Will',
    description: 'Complete 30 consecutive days',
    criteria: 'Achieve 30-day mission streak',
    icon: '🛡️',
    category: 'consistency',
    xpReward: 500,
    rarity: 'epic',
  },
  {
    id: '6',
    name: 'Speed Demon',
    description: 'Complete sprints under target time',
    criteria: 'Beat target time in sprint mission',
    icon: '⚡',
    category: 'endurance',
    xpReward: 100,
    rarity: 'uncommon',
  },
  {
    id: '7',
    name: 'Plank Master',
    description: 'Hold plank for 5 minutes',
    criteria: 'Hold plank for 300 seconds',
    icon: '🏋️',
    category: 'strength',
    xpReward: 150,
    rarity: 'rare',
  },
  {
    id: '8',
    name: 'Mountain Climber',
    description: 'Gain 1000m elevation in rucks',
    criteria: 'Total 1000m elevation in ruck sessions',
    icon: '🏔️',
    category: 'endurance',
    xpReward: 300,
    rarity: 'epic',
  },
  {
    id: '9',
    name: 'Elite Operator',
    description: 'Reach Colonel rank',
    criteria: 'Achieve Colonel military rank',
    icon: '🎖️',
    category: 'achievement',
    xpReward: 1000,
    rarity: 'legendary',
  },
];

// Mock earned badges (user has earned first 3)
const earnedBadgeIds = ['1', '2', '3'];

export const BadgesScreen: React.FC = () => {
  const { theme } = useTheme();
  const { user } = useUserStore();

  const earnedBadges = mockBadges.filter(badge => earnedBadgeIds.includes(badge.id));
  const unlockedBadges = mockBadges.filter(badge => !earnedBadgeIds.includes(badge.id));

  const getRarityColor = (rarity: string): string => {
    const colors: Record<string, string> = {
      common: theme.colors.textSecondary,
      uncommon: theme.colors.success,
      rare: theme.colors.accent,
      epic: theme.colors.warning,
      legendary: theme.colors.danger,
    };
    return colors[rarity] || theme.colors.textSecondary;
  };

  const getCategoryIcon = (category: BadgeCategory): string => {
    const icons: Record<BadgeCategory, string> = {
      endurance: '🏃',
      strength: '💪',
      consistency: '🔥',
      achievement: '🏆',
      special: '⭐',
    };
    return icons[category];
  };

  const BadgeCard: React.FC<{ badge: Badge; isEarned: boolean }> = ({ badge, isEarned }) => (
    <TouchableOpacity
      style={[
        styles.badgeCard,
        {
          backgroundColor: theme.colors.surface,
          opacity: isEarned ? 1 : 0.6,
          borderColor: getRarityColor(badge.rarity),
          borderWidth: isEarned ? 2 : 1,
        },
      ]}
      onPress={() => console.log('Badge details:', badge)}
    >
      <View style={styles.badgeHeader}>
        <Text style={[styles.badgeIcon, { opacity: isEarned ? 1 : 0.4 }]}>
          {badge.icon}
        </Text>
        <Text style={[styles.categoryIcon, { opacity: isEarned ? 1 : 0.4 }]}>
          {getCategoryIcon(badge.category)}
        </Text>
      </View>

      <Text style={[styles.badgeName, { color: theme.colors.text }]}>
        {badge.name}
      </Text>

      <Text style={[styles.badgeDescription, { color: theme.colors.textSecondary }]}>
        {badge.description}
      </Text>

      <Text style={[styles.badgeCriteria, { color: theme.colors.muted }]}>
        {badge.criteria}
      </Text>

      <View style={styles.badgeFooter}>
        <View style={[styles.rarityBadge, { backgroundColor: getRarityColor(badge.rarity) }]}>
          <Text style={[styles.rarityText, { color: theme.colors.background }]}>
            {badge.rarity.toUpperCase()}
          </Text>
        </View>
        <Text style={[styles.xpReward, { color: theme.colors.accent }]}>
          +{badge.xpReward} XP
        </Text>
      </View>

      {isEarned && (
        <View style={[styles.earnedOverlay, { backgroundColor: theme.colors.success }]}>
          <Text style={styles.earnedText}>✓</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  const totalBadges = mockBadges.length;
  const earnedCount = earnedBadges.length;
  const progressPercentage = (earnedCount / totalBadges) * 100;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.headerContent}>
            <View style={styles.headerText}>
              <Text style={[styles.title, { color: theme.colors.text }]}>
                🏅 Badges
              </Text>
              <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
                {earnedCount} of {totalBadges} earned
              </Text>
            </View>

            {user && <RankChip rank={user.rank} size="medium" />}
          </View>

          <View style={styles.progressContainer}>
            <ProgressRing
              progress={progressPercentage}
              size={100}
              strokeWidth={8}
              showPercentage={false}
            >
              <View style={styles.progressContent}>
                <Text style={[styles.progressNumber, { color: theme.colors.text }]}>
                  {earnedCount}
                </Text>
                <Text style={[styles.progressTotal, { color: theme.colors.textSecondary }]}>
                  /{totalBadges}
                </Text>
              </View>
            </ProgressRing>
          </View>
        </View>

        {/* Earned Badges */}
        {earnedBadges.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              🏆 Earned Badges
            </Text>
            <View style={styles.badgesGrid}>
              {earnedBadges.map((badge) => (
                <BadgeCard key={badge.id} badge={badge} isEarned={true} />
              ))}
            </View>
          </View>
        )}

        {/* Available Badges */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            🎯 Available Badges
          </Text>
          <View style={styles.badgesGrid}>
            {unlockedBadges.map((badge) => (
              <BadgeCard key={badge.id} badge={badge} isEarned={false} />
            ))}
          </View>
        </View>

        {/* Badge Categories */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            📋 Badge Categories
          </Text>
          <View style={styles.categoriesContainer}>
            {['endurance', 'strength', 'consistency', 'achievement', 'special'].map((category) => {
              const categoryBadges = mockBadges.filter(b => b.category === category);
              const earnedInCategory = categoryBadges.filter(b => earnedBadgeIds.includes(b.id));

              return (
                <View
                  key={category}
                  style={[styles.categoryCard, { backgroundColor: theme.colors.surface }]}
                >
                  <Text style={styles.categoryIconLarge}>
                    {getCategoryIcon(category as BadgeCategory)}
                  </Text>
                  <Text style={[styles.categoryName, { color: theme.colors.text }]}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </Text>
                  <Text style={[styles.categoryProgress, { color: theme.colors.textSecondary }]}>
                    {earnedInCategory.length}/{categoryBadges.length}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 24,
    marginBottom: 24,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
  },
  progressContainer: {
    alignItems: 'center',
  },
  progressContent: {
    alignItems: 'center',
  },
  progressNumber: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  progressTotal: {
    fontSize: 14,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  badgeCard: {
    width: '48%',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    position: 'relative',
  },
  badgeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  badgeIcon: {
    fontSize: 32,
  },
  categoryIcon: {
    fontSize: 16,
  },
  badgeName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  badgeDescription: {
    fontSize: 12,
    marginBottom: 4,
    lineHeight: 16,
  },
  badgeCriteria: {
    fontSize: 10,
    marginBottom: 12,
    lineHeight: 14,
  },
  badgeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rarityBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  rarityText: {
    fontSize: 8,
    fontWeight: 'bold',
  },
  xpReward: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  earnedOverlay: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  earnedText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '48%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryIconLarge: {
    fontSize: 32,
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  categoryProgress: {
    fontSize: 14,
  },
});