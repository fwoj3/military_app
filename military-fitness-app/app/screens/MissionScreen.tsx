import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useTheme } from '../../core/theme';
import { useMissionStore, useUserStore } from '../../core/store';
import { Mission, MissionType } from '../../core/database/types';
import { ProgressRing } from '../../ui/components';

interface MissionScreenProps {
  route?: {
    params?: {
      missionId?: string;
    };
  };
}

export const MissionScreen: React.FC<MissionScreenProps> = ({ route }) => {
  const { theme } = useTheme();
  const { missions, completeMission, setActiveMission } = useMissionStore();
  const { updateUserXP, user } = useUserStore();

  const missionId = route?.params?.missionId || missions.find(m => !m.completed)?.id;
  const mission = missions.find(m => m.id === missionId);

  const [isActive, setIsActive] = useState(false);
  const [currentScore, setCurrentScore] = useState(0);
  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimer(prevTimer => prevTimer + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  useEffect(() => {
    if (mission && isActive) {
      setActiveMission(mission);
    }
    return () => {
      if (isActive) {
        setActiveMission(null);
      }
    };
  }, [mission, isActive, setActiveMission]);

  if (!mission) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <View style={styles.emptyState}>
          <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>
            No Mission Found
          </Text>
          <Text style={[styles.emptySubtitle, { color: theme.colors.textSecondary }]}>
            Complete your current missions or wait for new ones to be assigned.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const progress = mission.target > 0 ? (currentScore / mission.target) * 100 : 0;
  const isCompleted = mission.completed;

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getMissionInstructions = (type: MissionType): string[] => {
    const instructions: Record<MissionType, string[]> = {
      pushups: [
        '1. Start in plank position with arms extended',
        '2. Lower your body until chest nearly touches ground',
        '3. Push back up to starting position',
        '4. Keep your body in straight line throughout',
        '5. Count each complete rep',
      ],
      sprints: [
        '1. Warm up with light jogging for 5 minutes',
        '2. Sprint at maximum effort for specified distance',
        '3. Walk or light jog for recovery between reps',
        '4. Maintain proper running form',
        '5. Cool down with walking',
      ],
      ruck: [
        '1. Secure pack with specified weight',
        '2. Maintain steady pace throughout',
        '3. Keep upright posture with pack',
        '4. Take breaks as needed for safety',
        '5. Track distance and time accurately',
      ],
      strength: [
        '1. Warm up all muscle groups',
        '2. Use proper form for each exercise',
        '3. Control both lifting and lowering phases',
        '4. Rest adequately between sets',
        '5. Focus on quality over speed',
      ],
      intervals: [
        '1. Start with 5-minute warm-up',
        '2. Alternate between high and low intensity',
        '3. Maintain target heart rate during work periods',
        '4. Use recovery periods wisely',
        '5. Finish with proper cool-down',
      ],
      core: [
        '1. Engage core muscles throughout',
        '2. Control your breathing',
        '3. Maintain proper alignment',
        '4. Focus on muscle activation',
        '5. Progress gradually in difficulty',
      ],
      plank: [
        '1. Start in forearm plank position',
        '2. Keep body in straight line from head to heels',
        '3. Engage core and glutes',
        '4. Breathe normally throughout',
        '5. Hold for specified duration',
      ],
    };
    return instructions[type] || [];
  };

  const handleStartMission = () => {
    setIsActive(true);
    setIsTimerRunning(true);
  };

  const handlePauseMission = () => {
    setIsTimerRunning(!isTimerRunning);
  };

  const handleCompleteMission = () => {
    Alert.alert(
      'Complete Mission',
      `Are you sure you want to complete this mission with a score of ${currentScore} ${mission.unit}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Complete',
          onPress: () => {
            completeMission(mission.id, currentScore, timer);
            setIsActive(false);
            setIsTimerRunning(false);

            // Award XP
            const baseXP = 50;
            const performanceBonus = currentScore >= mission.target ? 25 : 0;
            const totalXP = baseXP + performanceBonus;

            if (user) {
              updateUserXP(user.xp + totalXP);
            }

            Alert.alert(
              'Mission Complete!',
              `Great work! You earned ${totalXP} XP.`,
              [{ text: 'OK' }]
            );
          },
        },
      ]
    );
  };

  const incrementScore = () => {
    setCurrentScore(prev => prev + 1);
  };

  const decrementScore = () => {
    setCurrentScore(prev => Math.max(0, prev - 1));
  };

  if (isCompleted) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <ScrollView style={styles.scrollView}>
          <View style={styles.completedContainer}>
            <Text style={[styles.completedIcon, { color: theme.colors.success }]}>
              ✅
            </Text>
            <Text style={[styles.completedTitle, { color: theme.colors.text }]}>
              Mission Completed!
            </Text>
            <Text style={[styles.completedScore, { color: theme.colors.success }]}>
              {mission.score} / {mission.target} {mission.unit}
            </Text>
            {mission.duration && (
              <Text style={[styles.completedTime, { color: theme.colors.textSecondary }]}>
                Time: {formatTime(mission.duration)}
              </Text>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView style={styles.scrollView}>
        {/* Mission Header */}
        <View style={[styles.header, { backgroundColor: theme.colors.surface }]}>
          <Text style={[styles.missionType, { color: theme.colors.text }]}>
            {mission.type.toUpperCase()}
          </Text>
          <Text style={[styles.missionTarget, { color: theme.colors.textSecondary }]}>
            Target: {mission.target} {mission.unit}
            {mission.load && ` • ${mission.load}kg load`}
          </Text>
        </View>

        {/* Progress Section */}
        <View style={styles.progressSection}>
          <ProgressRing
            progress={progress}
            size={160}
            strokeWidth={12}
            showPercentage={false}
          >
            <View style={styles.progressContent}>
              <Text style={[styles.currentScore, { color: theme.colors.text }]}>
                {currentScore}
              </Text>
              <Text style={[styles.scoreLabel, { color: theme.colors.textSecondary }]}>
                / {mission.target}
              </Text>
            </View>
          </ProgressRing>

          {/* Timer */}
          <Text style={[styles.timer, { color: theme.colors.text }]}>
            {formatTime(timer)}
          </Text>
        </View>

        {/* Score Controls */}
        {isActive && (
          <View style={styles.controls}>
            <TouchableOpacity
              style={[styles.controlButton, { backgroundColor: theme.colors.danger }]}
              onPress={decrementScore}
            >
              <Text style={styles.controlButtonText}>-</Text>
            </TouchableOpacity>

            <View style={styles.scoreDisplay}>
              <TouchableOpacity
                style={[styles.incrementButton, { backgroundColor: theme.colors.accent }]}
                onPress={incrementScore}
              >
                <Text style={styles.incrementButtonText}>+1 Rep</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[styles.controlButton, { backgroundColor: theme.colors.primary }]}
              onPress={handlePauseMission}
            >
              <Text style={styles.controlButtonText}>
                {isTimerRunning ? '⏸️' : '▶️'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Instructions */}
        <View style={styles.instructionsContainer}>
          <Text style={[styles.instructionsTitle, { color: theme.colors.text }]}>
            Instructions
          </Text>
          {getMissionInstructions(mission.type).map((instruction, index) => (
            <Text
              key={index}
              style={[styles.instruction, { color: theme.colors.textSecondary }]}
            >
              {instruction}
            </Text>
          ))}
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          {!isActive ? (
            <TouchableOpacity
              style={[styles.primaryButton, { backgroundColor: theme.colors.accent }]}
              onPress={handleStartMission}
            >
              <Text style={styles.primaryButtonText}>Start Mission</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.primaryButton, { backgroundColor: theme.colors.success }]}
              onPress={handleCompleteMission}
            >
              <Text style={styles.primaryButtonText}>Complete Mission</Text>
            </TouchableOpacity>
          )}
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
    alignItems: 'center',
    marginBottom: 24,
  },
  missionType: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  missionTarget: {
    fontSize: 16,
  },
  progressSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  progressContent: {
    alignItems: 'center',
  },
  currentScore: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  scoreLabel: {
    fontSize: 16,
  },
  timer: {
    fontSize: 24,
    fontWeight: '600',
    marginTop: 16,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  controlButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlButtonText: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
  },
  scoreDisplay: {
    marginHorizontal: 40,
  },
  incrementButton: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  incrementButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  instructionsContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  instructionsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  instruction: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  actionButtons: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  primaryButton: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  emptySubtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  completedContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  completedIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  completedTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  completedScore: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
  completedTime: {
    fontSize: 16,
  },
});