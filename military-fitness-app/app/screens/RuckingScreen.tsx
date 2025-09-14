import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { useTheme } from '../../core/theme';
import { useUserStore } from '../../core/store';
import { ProgressRing } from '../../ui/components';

interface RuckingSession {
  isActive: boolean;
  startTime: Date | null;
  distance: number; // in meters
  duration: number; // in seconds
  elevationGain: number; // in meters
  currentPace: number; // min per km
}

export const RuckingScreen: React.FC = () => {
  const { theme } = useTheme();
  const { user } = useUserStore();

  const [session, setSession] = useState<RuckingSession>({
    isActive: false,
    startTime: null,
    distance: 0,
    duration: 0,
    elevationGain: 0,
    currentPace: 0,
  });

  const [isPaused, setIsPaused] = useState(false);

  // Simulate GPS tracking
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (session.isActive && !isPaused) {
      interval = setInterval(() => {
        setSession(prev => {
          // Simulate movement - in real app, this would come from GPS
          const speedMetersPerSecond = 1.4; // ~5 km/h walking pace
          const newDistance = prev.distance + speedMetersPerSecond;
          const newDuration = prev.duration + 1;
          const newElevation = prev.elevationGain + (Math.random() > 0.7 ? 0.5 : 0);

          // Calculate current pace (min per km)
          const paceMinPerKm = newDistance > 0 ? (newDuration / 60) / (newDistance / 1000) : 0;

          return {
            ...prev,
            distance: newDistance,
            duration: newDuration,
            elevationGain: newElevation,
            currentPace: paceMinPerKm,
          };
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [session.isActive, isPaused]);

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDistance = (meters: number): string => {
    if (meters < 1000) {
      return `${Math.round(meters)}m`;
    }
    return `${(meters / 1000).toFixed(2)}km`;
  };

  const formatPace = (minPerKm: number): string => {
    if (minPerKm === 0) return '--:--';
    const minutes = Math.floor(minPerKm);
    const seconds = Math.round((minPerKm - minutes) * 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const startSession = () => {
    Alert.alert(
      'Start Rucking Session',
      'Make sure you have your pack secured and GPS enabled.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Start',
          onPress: () => {
            setSession({
              isActive: true,
              startTime: new Date(),
              distance: 0,
              duration: 0,
              elevationGain: 0,
              currentPace: 0,
            });
            setIsPaused(false);
          },
        },
      ]
    );
  };

  const pauseSession = () => {
    setIsPaused(true);
  };

  const resumeSession = () => {
    setIsPaused(false);
  };

  const endSession = () => {
    Alert.alert(
      'End Rucking Session',
      `Are you sure you want to end this session?\n\nDistance: ${formatDistance(session.distance)}\nTime: ${formatTime(session.duration)}`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'End Session',
          style: 'destructive',
          onPress: () => {
            // In real app, save session to database
            console.log('Saving ruck session:', session);

            Alert.alert(
              'Session Saved!',
              `Great job! You completed ${formatDistance(session.distance)} in ${formatTime(session.duration)}.`,
              [{ text: 'OK' }]
            );

            setSession({
              isActive: false,
              startTime: null,
              distance: 0,
              duration: 0,
              elevationGain: 0,
              currentPace: 0,
            });
            setIsPaused(false);
          },
        },
      ]
    );
  };

  const targetDistance = 5000; // 5km target
  const progressPercentage = Math.min((session.distance / targetDistance) * 100, 100);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: theme.colors.surface }]}>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            🎒 Rucking
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
            Pack Weight: {user?.settings.ruckWeightKg || 15}kg
          </Text>
        </View>

        {!session.isActive ? (
          /* Pre-session view */
          <View style={styles.preSessionContainer}>
            <View style={[styles.infoCard, { backgroundColor: theme.colors.surface }]}>
              <Text style={[styles.infoTitle, { color: theme.colors.text }]}>
                Ready to Ruck?
              </Text>
              <Text style={[styles.infoText, { color: theme.colors.textSecondary }]}>
                Rucking is a military-inspired exercise that combines walking with carrying a weighted pack.
                It builds endurance, strengthens your core, and improves overall fitness.
              </Text>
            </View>

            <View style={[styles.checklistCard, { backgroundColor: theme.colors.surface }]}>
              <Text style={[styles.checklistTitle, { color: theme.colors.text }]}>
                Pre-Ruck Checklist:
              </Text>
              <Text style={[styles.checklistItem, { color: theme.colors.textSecondary }]}>
                ✓ Pack secured with {user?.settings.ruckWeightKg || 15}kg weight
              </Text>
              <Text style={[styles.checklistItem, { color: theme.colors.textSecondary }]}>
                ✓ Comfortable, broken-in boots
              </Text>
              <Text style={[styles.checklistItem, { color: theme.colors.textSecondary }]}>
                ✓ Hydration ready
              </Text>
              <Text style={[styles.checklistItem, { color: theme.colors.textSecondary }]}>
                ✓ Phone GPS enabled
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.startButton, { backgroundColor: theme.colors.accent }]}
              onPress={startSession}
            >
              <Text style={styles.startButtonText}>Start Rucking Session</Text>
            </TouchableOpacity>
          </View>
        ) : (
          /* Active session view */
          <View style={styles.activeSessionContainer}>
            {/* Progress Ring */}
            <View style={styles.progressSection}>
              <ProgressRing
                progress={progressPercentage}
                size={200}
                strokeWidth={16}
                color={theme.colors.primary}
                showPercentage={false}
              >
                <View style={styles.progressContent}>
                  <Text style={[styles.distanceValue, { color: theme.colors.text }]}>
                    {formatDistance(session.distance)}
                  </Text>
                  <Text style={[styles.distanceLabel, { color: theme.colors.textSecondary }]}>
                    / {formatDistance(targetDistance)}
                  </Text>
                </View>
              </ProgressRing>

              <Text style={[styles.timer, { color: theme.colors.text }]}>
                {formatTime(session.duration)}
              </Text>
              {isPaused && (
                <Text style={[styles.pausedText, { color: theme.colors.warning }]}>
                  PAUSED
                </Text>
              )}
            </View>

            {/* Stats Grid */}
            <View style={styles.statsGrid}>
              <View style={[styles.statCard, { backgroundColor: theme.colors.surface }]}>
                <Text style={[styles.statValue, { color: theme.colors.text }]}>
                  {formatPace(session.currentPace)}
                </Text>
                <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                  Current Pace
                </Text>
                <Text style={[styles.statUnit, { color: theme.colors.textSecondary }]}>
                  min/km
                </Text>
              </View>

              <View style={[styles.statCard, { backgroundColor: theme.colors.surface }]}>
                <Text style={[styles.statValue, { color: theme.colors.text }]}>
                  {Math.round(session.elevationGain)}
                </Text>
                <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                  Elevation Gain
                </Text>
                <Text style={[styles.statUnit, { color: theme.colors.textSecondary }]}>
                  meters
                </Text>
              </View>

              <View style={[styles.statCard, { backgroundColor: theme.colors.surface }]}>
                <Text style={[styles.statValue, { color: theme.colors.text }]}>
                  {Math.round((session.distance / session.duration) * 3.6 * 100) / 100 || 0}
                </Text>
                <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                  Avg Speed
                </Text>
                <Text style={[styles.statUnit, { color: theme.colors.textSecondary }]}>
                  km/h
                </Text>
              </View>
            </View>

            {/* Control Buttons */}
            <View style={styles.controlButtons}>
              {!isPaused ? (
                <TouchableOpacity
                  style={[styles.pauseButton, { backgroundColor: theme.colors.warning }]}
                  onPress={pauseSession}
                >
                  <Text style={styles.controlButtonText}>⏸️ Pause</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={[styles.resumeButton, { backgroundColor: theme.colors.success }]}
                  onPress={resumeSession}
                >
                  <Text style={styles.controlButtonText}>▶️ Resume</Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={[styles.endButton, { backgroundColor: theme.colors.danger }]}
                onPress={endSession}
              >
                <Text style={styles.controlButtonText}>⏹️ End Session</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
  },
  preSessionContainer: {
    paddingHorizontal: 20,
  },
  infoCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 16,
    lineHeight: 24,
  },
  checklistCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 32,
  },
  checklistTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  checklistItem: {
    fontSize: 16,
    marginBottom: 8,
    lineHeight: 24,
  },
  startButton: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 32,
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  activeSessionContainer: {
    paddingHorizontal: 20,
  },
  progressSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  progressContent: {
    alignItems: 'center',
  },
  distanceValue: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  distanceLabel: {
    fontSize: 16,
  },
  timer: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 16,
  },
  pausedText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 2,
  },
  statUnit: {
    fontSize: 10,
  },
  controlButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
    marginBottom: 32,
  },
  pauseButton: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  resumeButton: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  endButton: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  controlButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
});