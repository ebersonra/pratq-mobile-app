import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';
import { MainTabs } from './MainTabs';
import { ReviewSessionScreen } from '../screens/ReviewSessionScreen';
import { WritingPracticeScreen } from '../screens/WritingPracticeScreen';
import { TopicDetailScreen } from '../screens/TopicDetailScreen';
import { TopicFormScreen } from '../screens/TopicFormScreen';
import { useTheme } from '../theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { colors } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.ink,
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen
        name="ReviewSession"
        component={ReviewSessionScreen}
        options={{ title: 'Revisão' }}
      />
      <Stack.Screen
        name="WritingPractice"
        component={WritingPracticeScreen}
        options={{ title: 'Treino de escrita' }}
      />
      <Stack.Screen name="TopicDetail" component={TopicDetailScreen} options={{ title: 'Tópico' }} />
      <Stack.Screen name="TopicForm" component={TopicFormScreen} options={{ title: 'Novo tópico' }} />
    </Stack.Navigator>
  );
}
