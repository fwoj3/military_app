import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from '../../core/theme';
import { useUserStore, useMissionStore } from '../../core/store';
import { MissionCard, ProgressRing, RankChip, StreakFlame } from '../../ui/components';

export const HomeScreen: React.FC = () => {
  const { theme } = useTheme();
  const { user } = useUserStore();
  const { getTodayMissions, todayMissions } = useMissionStore();

  useEffect(() => {
    getTodayMissions();
  }, [getTodayMissions]);

  if (!user) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text style={[styles.errorText, { color: theme.colors.text }]}>
          User not found. Please log in.
        </Text>
      </SafeAreaView>
    );
  }

  const completedMissions = todayMissions.filter(m => m.completed);
  const pendingMissions = todayMissions.filter(m => !m.completed);
  const dailyProgress = todayMissions.length > 0
    ? (completedMissions.length / todayMissions.length) * 100
    : 0;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: theme.colors.textSecondary }]}>
              Welcome back,
            </Text>
            <Text style={[styles.userName, { color: theme.colors.text }]}>
              {user.name}
            </Text>
          </View>
          <RankChip rank={user.rank} size="large" />
        </View>

        {/* Stats Overview */}
        <View style={[styles.statsContainer, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <ProgressRing progress={dailyProgress} size={80} strokeWidth={6}>
                <Text style={[styles.progressLabel, { color: theme.colors.text }]}>
                  Daily
                </Text>
              </ProgressRing>
              <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                Progress
              </Text>
            </View>

            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: theme.colors.text }]}>
                {user.xp.toLocaleString()}
              </Text>
              <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                Total XP
              </Text>
            </View>

            <View style={styles.statItem}>
              <StreakFlame streak={user.streak} size="medium" />
            </View>
          </View>
        </View>

        {/* Today's Missions */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Today's Missions
            </Text>
            <Text style={[styles.missionCount, { color: theme.colors.textSecondary }]}>
              {completedMissions.length}/{todayMissions.length} completed
            </Text>
          </View>

          {todayMissions.length === 0 ? (
            <View style={[styles.emptyState, { backgroundColor: theme.colors.surface }]}>
              <Text style={[styles.emptyStateTitle, { color: theme.colors.text }]}>
                No missions today
              </Text>
              <Text style={[styles.emptyStateSubtitle, { color: theme.colors.textSecondary }]}>
                Your next missions will be generated tomorrow
              </Text>
            </View>
          ) : (
            <View>
              {pendingMissions.map((mission) => (
                <MissionCard
                  key={mission.id}
                  mission={mission}
                  onPress={(mission) => {
                    console.log('Navigate to mission detail:', mission);
                  }}
                />
              ))}

              {completedMissions.length > 0 && (
                <>
                  <Text style={[styles.completedHeader, { color: theme.colors.success }]}>
                    Completed Today
                  </Text>
                  {completedMissions.map((mission) => (
                    <MissionCard
                      key={mission.id}
                      mission={mission}
                      onPress={(mission) => {
                        console.log('View completed mission:', mission);
                      }}
                    />
                  ))}
                </>
              )}
            </View>
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Quick Actions
          </Text>
          <View style={styles.quickActions}>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: theme.colors.primary }]}
              onPress={() => console.log('Navigate to Rucking')}
            >
              <Text style={styles.actionIcon}>🎒</Text>
              <Text style={[styles.actionText, { color: theme.colors.background }]}>
                Start Ruck
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: theme.colors.accent }]}
              onPress={() => console.log('Navigate to Training')}
            >
              <Text style={styles.actionIcon}>💪</Text>
              <Text style={[styles.actionText, { color: theme.colors.background }]}>
                Quick Workout
              </Text>
            </TouchableOpacity>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    marginBottom: 24,
  },
  greeting: {
    fontSize: 16,
    marginBottom: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statsContainer: {
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
  progressLabel: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  missionCount: {
    fontSize: 14,
  },
  completedHeader: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyState: {
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  emptyStateSubtitle: {
    fontSize: 14,
    textAlign: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  actionButton: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    margin: 20,
  },
});