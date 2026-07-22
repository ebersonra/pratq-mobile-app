import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme, radius, spacing, typography } from '../theme';

interface Props {
  kind: 'success' | 'warning';
  message: string;
}

export function InlineFeedback({ kind, message }: Props) {
  const { colors } = useTheme();
  const bg = kind === 'success' ? colors.successMuted : colors.warningMuted;
  const fg = kind === 'success' ? colors.success : colors.warning;

  return (
    <View style={[styles.box, { backgroundColor: bg }]}>
      <Text style={[styles.text, { color: fg }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    padding: spacing.md,
    borderRadius: radius.md,
    marginTop: spacing.md,
  },
  text: { fontSize: typography.body, fontWeight: '500' },
});
