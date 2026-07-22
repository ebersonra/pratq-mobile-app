import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme, spacing, typography } from '../theme';

interface Props {
  xp: number;
  label?: string;
}

export function XpChip({ xp, label = 'XP hoje' }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.wrap, { borderColor: colors.border }]}>
      <Text style={[styles.label, { color: colors.textMuted }]}>{label}</Text>
      <Text style={[styles.num, { color: colors.ink }]}>{xp}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 999,
    borderWidth: 1,
    alignItems: 'center',
  },
  label: { fontSize: typography.caption },
  num: { fontSize: typography.stat, fontWeight: '600' },
});
