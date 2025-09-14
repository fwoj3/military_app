import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../core/theme';

interface RankChipProps {
  rank: string;
  style?: ViewStyle;
  size?: 'small' | 'medium' | 'large';
}

const getRankIcon = (rank: string): string => {
  const icons: Record<string, string> = {
    recruit: '🔰',
    private: '⭐',
    corporal: '⭐⭐',
    sergeant: '🎖️',
    lieutenant: '🏅',
    captain: '🎯',
    major: '🏆',
    colonel: '👑',
  };
  return icons[rank.toLowerCase()] || '🔰';
};

const formatRank = (rank: string): string => {
  return rank.charAt(0).toUpperCase() + rank.slice(1);
};

export const RankChip: React.FC<RankChipProps> = ({
  rank,
  style,
  size = 'medium',
}) => {
  const { theme } = useTheme();

  const sizeStyles = {
    small: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      fontSize: 12,
      iconSize: 12,
    },
    medium: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      fontSize: 14,
      iconSize: 14,
    },
    large: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      fontSize: 16,
      iconSize: 16,
    },
  };

  const currentSize = sizeStyles[size];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.primary,
          paddingHorizontal: currentSize.paddingHorizontal,
          paddingVertical: currentSize.paddingVertical,
        },
        style,
      ]}
    >
      <Text style={[styles.icon, { fontSize: currentSize.iconSize }]}>
        {getRankIcon(rank)}
      </Text>
      <Text
        style={[
          styles.text,
          {
            color: theme.colors.background,
            fontSize: currentSize.fontSize,
          },
        ]}
      >
        {formatRank(rank)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  icon: {
    marginRight: 6,
  },
  text: {
    fontWeight: '600',
  },
});