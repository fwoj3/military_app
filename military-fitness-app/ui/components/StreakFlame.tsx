import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, ViewStyle } from 'react-native';
import { useTheme } from '../../core/theme';

interface StreakFlameProps {
  streak: number;
  style?: ViewStyle;
  size?: 'small' | 'medium' | 'large';
  animated?: boolean;
}

export const StreakFlame: React.FC<StreakFlameProps> = ({
  streak,
  style,
  size = 'medium',
  animated = true,
}) => {
  const { theme } = useTheme();
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  const sizeStyles = {
    small: {
      containerSize: 40,
      flameSize: 20,
      textSize: 10,
    },
    medium: {
      containerSize: 60,
      flameSize: 28,
      textSize: 12,
    },
    large: {
      containerSize: 80,
      flameSize: 36,
      textSize: 14,
    },
  };

  const currentSize = sizeStyles[size];

  useEffect(() => {
    if (animated && streak > 0) {
      const pulse = Animated.sequence([
        Animated.parallel([
          Animated.timing(scaleAnim, {
            toValue: 1.2,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim, {
            toValue: 0.7,
            duration: 800,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ]),
      ]);

      const loop = Animated.loop(pulse, { iterations: -1 });
      loop.start();

      return () => loop.stop();
    }
  }, [animated, streak, scaleAnim, opacityAnim]);

  const getFlameColor = (streak: number): string => {
    if (streak === 0) return theme.colors.textSecondary;
    if (streak < 7) return theme.colors.warning;
    if (streak < 30) return theme.colors.accent;
    return theme.colors.danger; // Hot streak!
  };

  const getFlameIntensity = (streak: number): string => {
    if (streak === 0) return '🔥'; // Gray flame
    if (streak < 3) return '🔥';
    if (streak < 7) return '🔥🔥';
    if (streak < 15) return '🔥🔥🔥';
    if (streak < 30) return '🔥🔥🔥🔥';
    return '🔥🔥🔥🔥🔥'; // Maximum fire!
  };

  return (
    <View
      style={[
        styles.container,
        {
          width: currentSize.containerSize,
          height: currentSize.containerSize,
        },
        style,
      ]}
    >
      <Animated.View
        style={[
          styles.flameContainer,
          {
            transform: [{ scale: scaleAnim }],
            opacity: opacityAnim,
          },
        ]}
      >
        <Text style={[styles.flame, { fontSize: currentSize.flameSize }]}>
          {streak > 0 ? getFlameIntensity(streak) : '🔥'}
        </Text>
      </Animated.View>

      <View
        style={[
          styles.streakBadge,
          {
            backgroundColor: getFlameColor(streak),
            minWidth: currentSize.containerSize * 0.6,
          },
        ]}
      >
        <Text
          style={[
            styles.streakText,
            {
              color: streak === 0 ? theme.colors.text : theme.colors.background,
              fontSize: currentSize.textSize,
            },
          ]}
        >
          {streak}
        </Text>
      </View>

      <Text style={[styles.label, { color: theme.colors.textSecondary }]}>
        Day Streak
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  flameContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  flame: {
    textAlign: 'center',
  },
  streakBadge: {
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: -8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  streakText: {
    fontWeight: 'bold',
    textAlign: 'center',
  },
  label: {
    fontSize: 10,
    marginTop: 4,
    textAlign: 'center',
  },
});