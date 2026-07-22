import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { WritingPracticeScreenProps } from '../navigation/types';
import { CorrectionDiff } from '../components/CorrectionDiff';
import { PrimaryButton, ScreenShell } from '../components/ui';
import type { WritingAttemptResponse } from '../domain/types';
import { useRepositories } from '../services/RepositoriesContext';
import { useProfileStore } from '../store/profile.store';
import { radius, spacing, typography, useTheme } from '../theme';

export function WritingPracticeScreen({ route }: WritingPracticeScreenProps) {
  const topicId = route.params?.topicId;
  const { colors } = useTheme();
  const repos = useRepositories();
  const setProfile = useProfileStore((s) => s.setProfile);
  const inputRef = useRef<TextInput>(null);

  const [prompt, setPrompt] = useState('');
  const [promptTopicId, setPromptTopicId] = useState<string | undefined>(topicId);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<WritingAttemptResponse | null>(null);

  const loadPrompt = useCallback(async () => {
    setLoading(true);
    const p = await repos.writing.getPrompt(topicId);
    setPrompt(p.prompt);
    setPromptTopicId(p.topicId ?? topicId);
    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 300);
  }, [repos, topicId]);

  useEffect(() => {
    loadPrompt();
  }, [loadPrompt]);

  const submit = async () => {
    if (!text.trim() || submitting) return;
    setSubmitting(true);
    try {
      const res = await repos.writing.submitAttempt({
        prompt,
        originalText: text,
        topicId: promptTopicId,
        createCardFromError: true,
      });
      setResult(res);
      const profile = await repos.gamification.getProfile();
      setProfile(profile);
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

  return (
    <ScreenShell>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView keyboardShouldPersistTaps="handled">
          <Text style={[styles.prompt, { color: colors.textSecondary }]}>{prompt}</Text>

          <TextInput
            ref={inputRef}
            value={text}
            onChangeText={setText}
            multiline
            placeholder="Escreva aqui..."
            placeholderTextColor={colors.textMuted}
            style={[
              styles.input,
              { color: colors.ink, borderColor: colors.border, backgroundColor: colors.surface },
            ]}
          />

          {!result ? (
            <View style={{ marginTop: spacing.lg }}>
              <PrimaryButton
                title={submitting ? 'Enviando...' : 'Corrigir'}
                onPress={submit}
                disabled={submitting}
              />
            </View>
          ) : (
            <CorrectionDiff
              original={result.attempt.originalText}
              corrected={result.attempt.correctedText}
              explanation={result.attempt.explanation}
            />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  prompt: { fontSize: typography.body, lineHeight: 22, marginBottom: spacing.lg },
  input: {
    minHeight: 140,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    fontSize: typography.body,
    textAlignVertical: 'top',
  },
});
