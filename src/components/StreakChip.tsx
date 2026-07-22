import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, spacing, typography } from '../theme';

interface Props {
  streak: number;
  atRisk?: boolean;
}

export function StreakChip({ streak, atRisk }: Props) {
  const { colors } = useTheme();
  const color = atRisk ? colors.warning : colors.textSecondary;

  return (
    <View style={[styles.wrap, { borderColor: colors.border }]}>
      <Ionicons name="flame-outline" size={16} color={color} />
      <Text style={[styles.num, { color }]}>{streak}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 999,
    borderWidth: 1,
  },
  num: {
    fontSize: typography.stat,
    fontWeight: '600',
  },
});
