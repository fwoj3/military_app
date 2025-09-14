import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { useTheme } from '../../core/theme';
import { Mission, MissionType } from '../../core/database/types';

interface MissionCardProps {
  mission: Mission;
  onPress?: (mission: Mission) => void;
  style?: ViewStyle;
}

const getMissionIcon = (type: MissionType): string => {
  const icons: Record<MissionType, string> = {
    pushups: '💪',
    sprints: '🏃',
    ruck: '🎒',
    strength: '🏋️',
    intervals: '⏱️',
    core: '🔥',
    plank: '🏋️‍♂️',
  };
  return icons[type] || '💪';
};

const formatMissionType = (type: MissionType): string => {
  const formatted: Record<MissionType, string> = {
    pushups: 'Push-ups',
    sprints: 'Sprints',
    ruck: 'Rucking',
    strength: 'Strength',
    intervals: 'Intervals',
    core: 'Core',
    plank: 'Plank',
  };
  return formatted[type] || type;
};

export const MissionCard: React.FC<MissionCardProps> = ({
  mission,
  onPress,
  style,
}) => {
  const { theme } = useTheme();

  const handlePress = () => {
    if (onPress) {
      onPress(mission);
    }
  };

  const isCompleted = mission.completed;
  const progressPercentage = isCompleted
    ? 100
    : mission.score
      ? Math.min((mission.score / mission.target) * 100, 100)
      : 0;

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: theme.colors.surface }, style]}
      onPress={handlePress}
      disabled={!onPress}
    >
      <View style={styles.header}>
        <View style={styles.typeContainer}>
          <Text style={styles.icon}>{getMissionIcon(mission.type)}</Text>
          <View>
            <Text style={[styles.title, { color: theme.colors.text }]}>
              {formatMissionType(mission.type)}
            </Text>
            <Text style={[styles.target, { color: theme.colors.textSecondary }]}>
              {mission.target} {mission.unit}
              {mission.load && ` • ${mission.load}kg load`}
            </Text>
          </View>
        </View>

        <View style={styles.statusContainer}>
          {isCompleted ? (
            <View style={[styles.completedBadge, { backgroundColor: theme.colors.success }]}>
              <Text style={[styles.completedText, { color: theme.colors.background }]}>
                ✓ Done
              </Text>
            </View>
          ) : (
            <View style={[styles.pendingBadge, { backgroundColor: theme.colors.warning }]}>
              <Text style={[styles.pendingText, { color: theme.colors.background }]}>
                Pending
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* Progress bar */}
      <View style={[styles.progressContainer, { backgroundColor: theme.colors.surfaceVariant }]}>
        <View
          style={[
            styles.progressBar,
            {
              width: `${progressPercentage}%`,
              backgroundColor: isCompleted ? theme.colors.success : theme.colors.accent,
            },
          ]}
        />
      </View>

      {/* Mission details */}
      <View style={styles.details}>
        {isCompleted && mission.score && (
          <Text style={[styles.score, { color: theme.colors.success }]}>
            Score: {mission.score} {mission.unit}
          </Text>
        )}
        {mission.duration && (
          <Text style={[styles.duration, { color: theme.colors.textSecondary }]}>
            Duration: {Math.floor(mission.duration / 60)}:{(mission.duration % 60).toString().padStart(2, '0')}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  typeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    fontSize: 24,
    marginRight: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 2,
  },
  target: {
    fontSize: 14,
    fontWeight: '400',
  },
  statusContainer: {
    alignItems: 'flex-end',
  },
  completedBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  completedText: {
    fontSize: 12,
    fontWeight: '600',
  },
  pendingBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  pendingText: {
    fontSize: 12,
    fontWeight: '600',
  },
  progressContainer: {
    height: 6,
    borderRadius: 3,
    marginBottom: 12,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 3,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  score: {
    fontSize: 14,
    fontWeight: '600',
  },
  duration: {
    fontSize: 12,
  },
});