import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme, spacing } from '../theme';

interface Props {
  current: number;
  total: number;
}

export function SessionProgress({ current, total }: Props) {
  const { colors } = useTheme();
  const ratio = total > 0 ? current / total : 0;

  return (
    <View style={[styles.track, { backgroundColor: colors.backgroundSecondary }]}>
      <View
        style={[
          styles.fill,
          { width: `${Math.min(100, ratio * 100)}%`, backgroundColor: colors.primary },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
    marginHorizontal: spacing.lg,
  },
  fill: { height: '100%' },
});
