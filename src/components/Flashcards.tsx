import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { Card } from '../domain/types';
import { useTheme, radius, spacing, typography } from '../theme';

interface Props {
  card: Card;
  revealed: boolean;
  onReveal?: () => void;
}

export function FlashcardShell({ card, revealed, children }: Props & { children?: React.ReactNode }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Text style={[styles.front, { color: colors.ink }]}>{card.front}</Text>
      {revealed ? (
        <>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          {children ?? (
            <Text style={[styles.back, { color: colors.textSecondary }]}>{card.back}</Text>
          )}
        </>
      ) : null}
    </View>
  );
}

export function QaCard(props: Props) {
  return <FlashcardShell {...props} />;
}

export function GapFillCard(props: Props) {
  return <FlashcardShell {...props} />;
}

export function TrueFalseCard(props: Props) {
  return <FlashcardShell {...props} />;
}

export function MultipleChoiceCard({
  card,
  revealed,
  selected,
  onSelect,
}: Props & { selected?: string; onSelect?: (opt: string) => void }) {
  const { colors } = useTheme();
  return (
    <FlashcardShell card={card} revealed={revealed}>
      {!revealed && card.options ? (
        <View style={styles.options}>
          {card.options.map((opt) => (
            <Text
              key={opt}
              onPress={() => onSelect?.(opt)}
              style={[
                styles.option,
                {
                  borderColor: colors.border,
                  backgroundColor: selected === opt ? colors.primaryMuted : colors.background,
                  color: colors.ink,
                },
              ]}
            >
              {opt}
            </Text>
          ))}
        </View>
      ) : (
        <Text style={[styles.back, { color: colors.textSecondary }]}>{card.back}</Text>
      )}
    </FlashcardShell>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.xl,
    minHeight: 200,
    justifyContent: 'center',
  },
  front: { fontSize: typography.title, fontWeight: '600', textAlign: 'center' },
  back: { fontSize: typography.body, textAlign: 'center', marginTop: spacing.sm },
  divider: { height: 1, marginVertical: spacing.lg },
  options: { gap: spacing.sm, marginTop: spacing.md },
  option: {
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    textAlign: 'center',
    overflow: 'hidden',
  },
});
