import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import type { TopicDetailScreenProps } from '../navigation/types';
import { PrimaryButton, ScreenShell } from '../components/ui';
import type { Card, Topic } from '../domain/types';
import { useRepositories } from '../services/RepositoriesContext';
import { radius, spacing, typography, useTheme } from '../theme';

export function TopicDetailScreen({ route, navigation }: TopicDetailScreenProps) {
  const { topicId } = route.params;
  const { colors } = useTheme();
  const repos = useRepositories();
  const [topic, setTopic] = useState<(Topic & { cards: Card[] }) | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const data = await repos.topics.getById(topicId);
    setTopic(data);
    setLoading(false);
  }, [repos, topicId]);

  useEffect(() => {
    load();
  }, [load]);

  if (loading || !topic) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return (
    <ScreenShell>
      <Text style={[styles.title, { color: colors.ink }]}>{topic.title}</Text>
      <Text style={[styles.summary, { color: colors.textSecondary }]}>{topic.summary}</Text>
      <Text style={[styles.section, { color: colors.textMuted }]}>
        {topic.cards.length} cartões
      </Text>

      <FlatList
        data={topic.cards}
        keyExtractor={(c) => c.id}
        style={{ marginTop: spacing.md }}
        contentContainerStyle={{ gap: spacing.sm }}
        renderItem={({ item }) => (
          <View
            style={[styles.cardRow, { backgroundColor: colors.surface, borderColor: colors.border }]}
          >
            <Text style={{ color: colors.ink, fontWeight: '500' }} numberOfLines={2}>
              {item.front}
            </Text>
            <Text style={{ color: colors.textMuted, fontSize: typography.caption }}>{item.type}</Text>
          </View>
        )}
      />

      <View style={{ marginTop: spacing.lg, gap: spacing.sm }}>
        <PrimaryButton
          title="Treinar escrita deste tópico"
          onPress={() => navigation.navigate('WritingPractice', { topicId })}
        />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: typography.title, fontWeight: '700' },
  summary: { marginTop: spacing.sm, lineHeight: 22 },
  section: { marginTop: spacing.lg, fontSize: typography.caption },
  cardRow: {
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.xs,
  },
});
