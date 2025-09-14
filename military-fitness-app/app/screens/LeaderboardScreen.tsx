import React, { useState } from 'react';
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
import { LeaderboardEntry } from '../../core/database/types';
import { RankChip, StreakFlame } from '../../ui/components';

// Mock leaderboard data
const mockLeaderboardData: LeaderboardEntry[] = [
  {
    userId: '1',
    userName: 'John "Ranger" Doe',
    userRank: 'corporal',
    xpWeek: 850,
    xpAll: 2450,
    streak: 12,
    clubId: 'alpha-squad',
  },
  {
    userId: '2',
    userName: 'Sarah "Steel" Johnson',
    userRank: 'sergeant',
    xpWeek: 920,
    xpAll: 3200,
    streak: 8,
    clubId: 'alpha-squad',
  },
  {
    userId: '3',
    userName: 'Mike "Thunder" Rodriguez',
    userRank: 'private',
    xpWeek: 780,
    xpAll: 1850,
    streak: 15,
    clubId: 'bravo-team',
  },
  {
    userId: '4',
    userName: 'Emma "Fortress" Chen',
    userRank: 'lieutenant',
    xpWeek: 1100,
    xpAll: 4500,
    streak: 22,
    clubId: 'alpha-squad',
  },
  {
    userId: '5',
    userName: 'David "Hawk" Williams',
    userRank: 'corporal',
    xpWeek: 650,
    xpAll: 2100,
    streak: 5,
    clubId: 'charlie-unit',
  },
  {
    userId: '6',
    userName: 'Lisa "Storm" Anderson',
    userRank: 'private',
    xpWeek: 720,
    xpAll: 1650,
    streak: 9,
    clubId: 'bravo-team',
  },
  {
    userId: '7',
    userName: 'Alex "Phoenix" Taylor',
    userRank: 'sergeant',
    xpWeek: 890,
    xpAll: 3850,
    streak: 18,
    clubId: 'delta-force',
  },
  {
    userId: '8',
    userName: 'Rachel "Viper" Brown',
    userRank: 'captain',
    xpWeek: 1250,
    xpAll: 5200,
    streak: 30,
    clubId: 'delta-force',
  },
];

type LeaderboardType = 'week' | 'all';

export const LeaderboardScreen: React.FC = () => {
  const { theme } = useTheme();
  const { user } = useUserStore();
  const [activeTab, setActiveTab] = useState<LeaderboardType>('week');

  // Sort data based on active tab
  const sortedData = [...mockLeaderboardData].sort((a, b) => {
    if (activeTab === 'week') {
      return b.xpWeek - a.xpWeek;
    }
    return b.xpAll - a.xpAll;
  });

  // Find current user position
  const currentUserPosition = sortedData.findIndex(entry => entry.userId === user?.id) + 1;

  const getRankPosition = (position: number): string => {
    if (position === 1) return '🥇';
    if (position === 2) return '🥈';
    if (position === 3) return '🥉';
    return `#${position}`;
  };

  const LeaderboardEntry: React.FC<{
    entry: LeaderboardEntry;
    position: number;
    isCurrentUser: boolean;
  }> = ({ entry, position, isCurrentUser }) => (
    <View
      style={[
        styles.entryCard,
        {
          backgroundColor: isCurrentUser ? theme.colors.accent + '20' : theme.colors.surface,
          borderColor: isCurrentUser ? theme.colors.accent : 'transparent',
          borderWidth: isCurrentUser ? 2 : 0,
        },
      ]}
    >
      <View style={styles.entryLeft}>
        <Text style={[styles.position, { color: theme.colors.text }]}>
          {getRankPosition(position)}
        </Text>
        <View style={styles.userInfo}>
          <Text style={[styles.userName, { color: theme.colors.text }]}>
            {entry.userName}
            {isCurrentUser && (
              <Text style={[styles.youLabel, { color: theme.colors.accent }]}> (You)</Text>
            )}
          </Text>
          <RankChip rank={entry.userRank} size="small" />
        </View>
      </View>

      <View style={styles.entryRight}>
        <View style={styles.statsContainer}>
          <Text style={[styles.xpValue, { color: theme.colors.text }]}>
            {activeTab === 'week'
              ? `${entry.xpWeek.toLocaleString()} XP`
              : `${entry.xpAll.toLocaleString()} XP`}
          </Text>
          <Text style={[styles.xpLabel, { color: theme.colors.textSecondary }]}>
            {activeTab === 'week' ? 'This Week' : 'All Time'}
          </Text>
        </View>
        <StreakFlame streak={entry.streak} size="small" animated={false} />
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          🏆 Leaderboard
        </Text>

        {currentUserPosition > 0 && (
          <View style={styles.userRankContainer}>
            <Text style={[styles.userRankText, { color: theme.colors.textSecondary }]}>
              Your Rank:
            </Text>
            <Text style={[styles.userRankValue, { color: theme.colors.accent }]}>
              {getRankPosition(currentUserPosition)}
            </Text>
          </View>
        )}
      </View>

      {/* Tab Selector */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'week' && {
              backgroundColor: theme.colors.primary,
            },
          ]}
          onPress={() => setActiveTab('week')}
        >
          <Text
            style={[
              styles.tabText,
              {
                color: activeTab === 'week' ? theme.colors.background : theme.colors.text,
              },
            ]}
          >
            This Week
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'all' && {
              backgroundColor: theme.colors.primary,
            },
          ]}
          onPress={() => setActiveTab('all')}
        >
          <Text
            style={[
              styles.tabText,
              {
                color: activeTab === 'all' ? theme.colors.background : theme.colors.text,
              },
            ]}
          >
            All Time
          </Text>
        </TouchableOpacity>
      </View>

      {/* Podium - Top 3 */}
      <View style={[styles.podiumContainer, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.podiumTitle, { color: theme.colors.text }]}>
          🏅 Top Performers
        </Text>

        <View style={styles.podium}>
          {/* Second Place */}
          {sortedData[1] && (
            <View style={[styles.podiumPlace, styles.secondPlace]}>
              <Text style={[styles.podiumRank, { color: theme.colors.textSecondary }]}>
                🥈
              </Text>
              <Text style={[styles.podiumName, { color: theme.colors.text }]}>
                {sortedData[1].userName.split(' ')[0]}
              </Text>
              <RankChip rank={sortedData[1].userRank} size="small" />
              <Text style={[styles.podiumXP, { color: theme.colors.accent }]}>
                {activeTab === 'week'
                  ? `${sortedData[1].xpWeek} XP`
                  : `${sortedData[1].xpAll.toLocaleString()} XP`}
              </Text>
            </View>
          )}

          {/* First Place */}
          {sortedData[0] && (
            <View style={[styles.podiumPlace, styles.firstPlace]}>
              <Text style={[styles.podiumRank, { color: theme.colors.warning }]}>
                🥇
              </Text>
              <Text style={[styles.podiumName, { color: theme.colors.text }]}>
                {sortedData[0].userName.split(' ')[0]}
              </Text>
              <RankChip rank={sortedData[0].userRank} size="small" />
              <Text style={[styles.podiumXP, { color: theme.colors.accent }]}>
                {activeTab === 'week'
                  ? `${sortedData[0].xpWeek} XP`
                  : `${sortedData[0].xpAll.toLocaleString()} XP`}
              </Text>
            </View>
          )}

          {/* Third Place */}
          {sortedData[2] && (
            <View style={[styles.podiumPlace, styles.thirdPlace]}>
              <Text style={[styles.podiumRank, { color: theme.colors.muted }]}>
                🥉
              </Text>
              <Text style={[styles.podiumName, { color: theme.colors.text }]}>
                {sortedData[2].userName.split(' ')[0]}
              </Text>
              <RankChip rank={sortedData[2].userRank} size="small" />
              <Text style={[styles.podiumXP, { color: theme.colors.accent }]}>
                {activeTab === 'week'
                  ? `${sortedData[2].xpWeek} XP`
                  : `${sortedData[2].xpAll.toLocaleString()} XP`}
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* Full Leaderboard */}
      <ScrollView style={styles.leaderboardList} showsVerticalScrollIndicator={false}>
        <View style={styles.listHeader}>
          <Text style={[styles.listTitle, { color: theme.colors.text }]}>
            Full Rankings
          </Text>
        </View>

        {sortedData.map((entry, index) => (
          <LeaderboardEntry
            key={entry.userId}
            entry={entry}
            position={index + 1}
            isCurrentUser={entry.userId === user?.id}
          />
        ))}

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  userRankContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userRankText: {
    fontSize: 16,
    marginRight: 8,
  },
  userRankValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
  },
  podiumContainer: {
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  podiumTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  podium: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  podiumPlace: {
    alignItems: 'center',
    marginHorizontal: 8,
    flex: 1,
  },
  firstPlace: {
    marginBottom: 0,
  },
  secondPlace: {
    marginBottom: 20,
  },
  thirdPlace: {
    marginBottom: 10,
  },
  podiumRank: {
    fontSize: 32,
    marginBottom: 8,
  },
  podiumName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
    textAlign: 'center',
  },
  podiumXP: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 4,
  },
  leaderboardList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  listHeader: {
    marginBottom: 16,
  },
  listTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  entryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  entryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  position: {
    fontSize: 18,
    fontWeight: 'bold',
    width: 40,
    textAlign: 'center',
  },
  userInfo: {
    flex: 1,
    marginLeft: 12,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  youLabel: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  entryRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statsContainer: {
    alignItems: 'flex-end',
    marginRight: 12,
  },
  xpValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  xpLabel: {
    fontSize: 12,
  },
  bottomPadding: {
    height: 20,
  },
});