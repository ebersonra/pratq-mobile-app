import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { StudiesScreenProps } from '../navigation/types';
import { MasteryBar } from '../components/MasteryBar';
import { PrimaryButton, ScreenShell } from '../components/ui';
import type { Subject, Topic } from '../domain/types';
import { useRepositories } from '../services/RepositoriesContext';
import { radius, spacing, typography, useTheme } from '../theme';

export function StudiesScreen({ navigation }: StudiesScreenProps) {
  const { colors } = useTheme();
  const repos = useRepositories();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const subs = await repos.subjects.list();
    setSubjects(subs);
    const topicLists = await Promise.all(subs.map((s) => repos.subjects.listTopics(s.id)));
    setTopics(topicLists.flat());
    setLoading(false);
  }, [repos]);

  useEffect(() => {
    const unsub = navigation.addListener('focus', load);
    load();
    return unsub;
  }, [navigation, load]);

  const subject = subjects[0];

  return (
    <ScreenShell>
      <Text style={[styles.title, { color: colors.ink }]}>Estudos</Text>
      {subject ? (
        <Text style={[styles.sub, { color: colors.textSecondary }]}>{subject.name}</Text>
      ) : null}

      {loading ? (
        <ActivityIndicator color={colors.primary} style={{ marginTop: spacing.xl }} />
      ) : (
        <FlatList
          data={topics}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: spacing.sm, paddingTop: spacing.lg, paddingBottom: spacing.xxl }}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => navigation.navigate('TopicDetail', { topicId: item.id })}
              style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <View style={styles.rowText}>
                <Text style={[styles.topicTitle, { color: colors.ink }]}>{item.title}</Text>
                <View style={styles.barRow}>
                  <MasteryBar level={item.masteryLevel} />
                  <Text style={[styles.pct, { color: colors.textMuted }]}>
                    {Math.round(item.masteryLevel * 100)}%
                  </Text>
                </View>
              </View>
            </Pressable>
          )}
        />
      )}

      {subject ? (
        <View style={{ marginTop: spacing.lg }}>
          <PrimaryButton
            title="Novo tópico"
            onPress={() => navigation.navigate('TopicForm', { subjectId: subject.id })}
          />
        </View>
      ) : null}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: typography.title, fontWeight: '700' },
  sub: { marginTop: spacing.xs, marginBottom: spacing.sm },
  row: {
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  rowText: { gap: spacing.sm },
  topicTitle: { fontSize: typography.body, fontWeight: '600' },
  barRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  pct: { fontSize: typography.caption, width: 36, textAlign: 'right' },
});
