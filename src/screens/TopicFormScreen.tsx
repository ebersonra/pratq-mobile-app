import React, { useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { TopicFormScreenProps } from '../navigation/types';
import { PrimaryButton, ScreenShell } from '../components/ui';
import { useRepositories } from '../services/RepositoriesContext';
import { radius, spacing, typography, useTheme } from '../theme';

export function TopicFormScreen({ route, navigation }: TopicFormScreenProps) {
  const { subjectId } = route.params;
  const { colors } = useTheme();
  const repos = useRepositories();
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [saving, setSaving] = useState(false);
  const [generating, setGenerating] = useState(false);

  const save = async () => {
    if (!title.trim()) return;
    setSaving(true);
    try {
      const topic = await repos.subjects.createTopic(subjectId, {
        title: title.trim(),
        summary: summary.trim(),
      });
      navigation.replace('TopicDetail', { topicId: topic.id });
    } finally {
      setSaving(false);
    }
  };

  const generate = async () => {
    if (!title.trim()) return;
    setGenerating(true);
    try {
      let topicId: string;
      if (summary.trim()) {
        const topic = await repos.subjects.createTopic(subjectId, {
          title: title.trim(),
          summary: summary.trim(),
        });
        topicId = topic.id;
      } else {
        const topic = await repos.subjects.createTopic(subjectId, {
          title: title.trim(),
          summary: 'Anotações da aula.',
        });
        topicId = topic.id;
      }
      await repos.topics.generateCards(topicId);
      navigation.replace('TopicDetail', { topicId });
    } finally {
      setGenerating(false);
    }
  };

  return (
    <ScreenShell>
      <ScrollView keyboardShouldPersistTaps="handled">
        <Text style={[styles.title, { color: colors.ink }]}>Novo tópico</Text>

        <Text style={[styles.label, { color: colors.textSecondary }]}>Título</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Ex: Present Continuous"
          placeholderTextColor={colors.textMuted}
          style={[
            styles.input,
            { color: colors.ink, borderColor: colors.border, backgroundColor: colors.surface },
          ]}
        />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Anotação da aula</Text>
        <TextInput
          value={summary}
          onChangeText={setSummary}
          multiline
          placeholder="Resumo do que você viu em aula..."
          placeholderTextColor={colors.textMuted}
          style={[
            styles.input,
            styles.multiline,
            { color: colors.ink, borderColor: colors.border, backgroundColor: colors.surface },
          ]}
        />

        <View style={styles.actions}>
          <PrimaryButton title={saving ? 'Salvando...' : 'Salvar'} onPress={save} disabled={saving} />
        </View>
        <View style={styles.actions}>
          <PrimaryButton
            variant="secondary"
            title={generating ? 'Gerando...' : 'Gerar cartões (IA mock)'}
            onPress={generate}
            disabled={generating}
          />
        </View>
        {generating ? <ActivityIndicator color={colors.primary} style={{ marginTop: spacing.md }} /> : null}
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: typography.title, fontWeight: '700', marginBottom: spacing.lg },
  label: { fontSize: typography.caption, marginBottom: spacing.xs, marginTop: spacing.md },
  input: {
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    fontSize: typography.body,
  },
  multiline: { minHeight: 120, textAlignVertical: 'top' },
  actions: { marginTop: spacing.lg },
});
