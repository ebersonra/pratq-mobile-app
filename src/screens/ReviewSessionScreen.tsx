import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import type { ReviewSessionScreenProps } from '../navigation/types';
import {
  GapFillCard,
  MultipleChoiceCard,
  QaCard,
  TrueFalseCard,
} from '../components/Flashcards';
import { InlineFeedback } from '../components/InlineFeedback';
import { SessionProgress } from '../components/SessionProgress';
import { StreakChip } from '../components/StreakChip';
import { XpChip } from '../components/XpChip';
import type { ReviewCardView } from '../domain/types';
import { useRepositories } from '../services/RepositoriesContext';
import { useProfileStore } from '../store/profile.store';
import { spacing, typography, useTheme } from '../theme';

export function ReviewSessionScreen({ navigation }: ReviewSessionScreenProps) {
  const { colors } = useTheme();
  const repos = useRepositories();
  const setProfile = useProfileStore((s) => s.setProfile);

  const [queue, setQueue] = useState<ReviewCardView[]>([]);
  const [total, setTotal] = useState(0);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'warning'; message: string } | null>(
    null,
  );
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [xpToday, setXpToday] = useState(0);
  const [streak, setStreak] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    const [session, profile] = await Promise.all([
      repos.review.getSession(),
      repos.gamification.getProfile(),
    ]);
    setQueue(session.cards);
    setTotal(session.totalDue);
    setIndex(0);
    setRevealed(false);
    setFeedback(null);
    setXpToday(profile.xpToday);
    setStreak(profile.currentStreak);
    setLoading(false);
  }, [repos]);

  useEffect(() => {
    load();
  }, [load]);

  const current = queue[index];

  const finishOrNext = () => {
    if (index + 1 >= queue.length) {
      navigation.goBack();
      return;
    }
    setIndex((i) => i + 1);
    setRevealed(false);
    setFeedback(null);
  };

  const answer = async (result: 'correct' | 'incorrect') => {
    if (!current || submitting) return;
    setSubmitting(true);
    try {
      const res = await repos.review.answerCard(current.card.id, result);
      setProfile({ ...res.profile, xpToday: xpToday + res.xpEarned });
      setXpToday((x) => x + res.xpEarned);
      setStreak(res.profile.currentStreak);
      setFeedback({
        kind: result === 'correct' ? 'success' : 'warning',
        message:
          result === 'correct'
            ? `Acertou! +${res.xpEarned} XP`
            : 'Errou — este cartão volta em breve.',
      });
      setRevealed(true);
      setTimeout(finishOrNext, 500);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (!current || queue.length === 0) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background, padding: spacing.lg }]}>
        <Text style={{ color: colors.textSecondary, fontSize: typography.body }}>
          Nada para revisar agora. Volte amanhã ou cadastre mais cartões.
        </Text>
        <Pressable onPress={() => navigation.goBack()} style={{ marginTop: spacing.lg }}>
          <Text style={{ color: colors.primary, fontWeight: '600' }}>Voltar</Text>
        </Pressable>
      </View>
    );
  }

  const cardProps = { card: current.card, revealed, onReveal: () => setRevealed(true) };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={styles.top}>
        <SessionProgress current={index} total={total} />
        <View style={styles.chips}>
          <StreakChip streak={streak} />
          <XpChip xp={xpToday} />
        </View>
        <Text style={[styles.remaining, { color: colors.textMuted }]}>
          {queue.length - index} restante{queue.length - index === 1 ? '' : 's'}
        </Text>
      </View>

      <View style={styles.cardArea}>
        {current.card.type === 'multiple_choice' ? (
          <MultipleChoiceCard {...cardProps} />
        ) : current.card.type === 'gap_fill' ? (
          <GapFillCard {...cardProps} />
        ) : current.card.type === 'true_false' ? (
          <TrueFalseCard {...cardProps} />
        ) : (
          <QaCard {...cardProps} />
        )}
        {feedback ? <InlineFeedback kind={feedback.kind} message={feedback.message} /> : null}
      </View>

      <View style={styles.actions}>
        {!revealed ? (
          <Pressable
            onPress={() => setRevealed(true)}
            style={[styles.actionBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}
          >
            <Text style={{ color: colors.ink, fontWeight: '600' }}>Mostrar resposta</Text>
          </Pressable>
        ) : (
          <>
            <Pressable
              disabled={submitting}
              onPress={() => answer('incorrect')}
              style={[styles.actionBtn, { borderColor: colors.border, backgroundColor: colors.surface }]}
            >
              <Text style={{ color: colors.warning, fontWeight: '600' }}>Errei</Text>
            </Pressable>
            <Pressable
              disabled={submitting}
              onPress={() => answer('correct')}
              style={[styles.actionBtn, { backgroundColor: colors.primary }]}
            >
              <Text style={{ color: colors.onPrimary, fontWeight: '600' }}>Acertei</Text>
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingTop: spacing.lg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  top: { gap: spacing.sm, marginBottom: spacing.lg },
  chips: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  remaining: {
    textAlign: 'center',
    fontSize: typography.caption,
    marginTop: spacing.xs,
  },
  cardArea: { flex: 1, paddingHorizontal: spacing.lg, justifyContent: 'center' },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  actionBtn: {
    flex: 1,
    minHeight: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
});
