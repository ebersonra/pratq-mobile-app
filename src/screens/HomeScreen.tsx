import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import type { HomeScreenProps } from '../navigation/types';
import { PrimaryButton, ScreenShell } from '../components/ui';
import { StreakChip } from '../components/StreakChip';
import { XpChip } from '../components/XpChip';
import { useRepositories } from '../services/RepositoriesContext';
import { useProfileStore } from '../store/profile.store';
import { spacing, typography, useTheme } from '../theme';
import { todayDateString } from '../domain/gamification';

export function HomeScreen({ navigation }: HomeScreenProps) {
  const { colors } = useTheme();
  const repos = useRepositories();
  const { profile, setProfile, streakAtRisk, setStreakAtRisk } = useProfileStore();
  const [dueCount, setDueCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [p, session] = await Promise.all([
        repos.gamification.getProfile(),
        repos.review.getSession(),
      ]);
      setProfile(p);
      setDueCount(session.totalDue);
      const today = todayDateString();
      setStreakAtRisk(p.lastActivityDate !== today && p.currentStreak > 0);
    } finally {
      setLoading(false);
    }
  }, [repos, setProfile, setStreakAtRisk]);

  useEffect(() => {
    const unsub = navigation.addListener('focus', load);
    load();
    return unsub;
  }, [navigation, load]);

  if (loading && !profile) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return (
    <ScreenShell
      headerRight={
        <>
          <StreakChip streak={profile?.currentStreak ?? 0} atRisk={streakAtRisk} />
          <XpChip xp={profile?.xpToday ?? 0} />
        </>
      }
    >
      <Text style={[styles.title, { color: colors.ink }]}>PratQ</Text>
      <Text style={[styles.sub, { color: colors.textSecondary }]}>
        Prática rápida — {dueCount} cartão{dueCount === 1 ? '' : 's'} para hoje
      </Text>

      <View style={styles.ctas}>
        <PrimaryButton
          title="Revisar"
          onPress={() => navigation.navigate('ReviewSession')}
        />
        <PrimaryButton
          title="Treinar escrita"
          variant="secondary"
          onPress={() => navigation.navigate('WritingPractice', undefined)}
        />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: '700', marginTop: spacing.xxl },
  sub: { fontSize: typography.body, marginTop: spacing.sm, marginBottom: spacing.xxxl },
  ctas: { flexDirection: 'row', gap: spacing.md },
});
