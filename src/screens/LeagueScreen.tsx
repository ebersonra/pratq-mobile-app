import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import type { LeagueScreenProps } from '../navigation/types';
import { ScreenShell } from '../components/ui';
import type { LeaderboardResponse } from '../domain/types';
import { MOCK_USER_ID } from '../domain/types';
import { useRepositories } from '../services/RepositoriesContext';
import { radius, spacing, typography, useTheme } from '../theme';

const LEAGUE_LABEL: Record<string, string> = {
  bronze: 'Bronze',
  prata: 'Prata',
  ouro: 'Ouro',
  diamante: 'Diamante',
};

export function LeagueScreen(_props: LeagueScreenProps) {
  const { colors } = useTheme();
  const repos = useRepositories();
  const [data, setData] = useState<LeaderboardResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setData(await repos.gamification.getLeaderboard());
    setLoading(false);
  }, [repos]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <ScreenShell>
      <View style={styles.header}>
        <View style={[styles.badge, { backgroundColor: colors.primaryMuted }]}>
          <Text style={[styles.badgeText, { color: colors.primary }]}>
            {data ? LEAGUE_LABEL[data.league] ?? data.league : '—'}
          </Text>
        </View>
        <Text style={[styles.sub, { color: colors.textSecondary }]}>
          Ranking semanal · desde {data?.weekStart ?? '—'}
        </Text>
      </View>

      {loading ? (
        <ActivityIndicator color={colors.primary} style={{ marginTop: spacing.xl }} />
      ) : (
        <FlatList
          data={data?.entries ?? []}
          keyExtractor={(item) => item.userId}
          contentContainerStyle={{ gap: spacing.sm, marginTop: spacing.lg }}
          renderItem={({ item }) => {
            const isSelf = item.userId === MOCK_USER_ID;
            return (
              <View
                style={[
                  styles.row,
                  {
                    backgroundColor: isSelf ? colors.primaryMuted : colors.surface,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text style={[styles.rank, { color: colors.textMuted }]}>{item.rank}</Text>
                <Text
                  style={[
                    styles.name,
                    { color: colors.ink, fontWeight: isSelf ? '700' : '500' },
                  ]}
                >
                  {item.displayName}
                </Text>
                <Text style={[styles.xp, { color: colors.textSecondary }]}>{item.weeklyXp} XP</Text>
              </View>
            );
          }}
        />
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.sm },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
  },
  badgeText: { fontWeight: '700', fontSize: typography.body },
  sub: { fontSize: typography.caption },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.md,
  },
  rank: { width: 24, fontSize: typography.body },
  name: { flex: 1, fontSize: typography.body },
  xp: { fontSize: typography.caption },
});
