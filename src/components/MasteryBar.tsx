import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';

interface Props {
  level: number;
}

export function MasteryBar({ level }: Props) {
  const { colors } = useTheme();
  const high = level >= 0.65;
  const fillColor = high ? colors.primary : colors.textMuted;

  return (
    <View style={[styles.track, { backgroundColor: colors.backgroundSecondary }]}>
      <View
        style={[
          styles.fill,
          { width: `${Math.round(level * 100)}%`, backgroundColor: fillColor },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 4, borderRadius: 2, overflow: 'hidden', flex: 1 },
  fill: { height: '100%' },
});
