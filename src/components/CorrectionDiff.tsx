import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme, radius, spacing, typography } from '../theme';

interface Props {
  original: string;
  corrected: string;
  explanation: string;
}

export function CorrectionDiff({ original, corrected, explanation }: Props) {
  const { colors } = useTheme();
  const changed = corrected !== original.trim();

  return (
    <View style={styles.wrap}>
      <Text style={[styles.original, { color: colors.textSecondary }]}>{original}</Text>
      {changed ? (
        <Text style={[styles.corrected, { backgroundColor: colors.successMuted, color: colors.ink }]}>
          {corrected}
        </Text>
      ) : null}
      <Text style={[styles.explanation, { color: colors.textSecondary }]}>{explanation}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.md, marginTop: spacing.lg },
  original: { fontSize: typography.body, lineHeight: 22 },
  corrected: {
    fontSize: typography.body,
    padding: spacing.md,
    borderRadius: radius.md,
    lineHeight: 22,
  },
  explanation: { fontSize: typography.caption, lineHeight: 20 },
});
