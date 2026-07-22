import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  ReviewSession: undefined;
  WritingPractice: { topicId?: string } | undefined;
  TopicDetail: { topicId: string };
  TopicForm: { subjectId: string };
};

export type MainTabParamList = {
  Home: undefined;
  Studies: undefined;
  League: undefined;
};

export type HomeScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

export type StudiesScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Studies'>,
  NativeStackScreenProps<RootStackParamList>
>;

export type LeagueScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'League'>,
  NativeStackScreenProps<RootStackParamList>
>;

export type ReviewSessionScreenProps = NativeStackScreenProps<RootStackParamList, 'ReviewSession'>;
export type WritingPracticeScreenProps = NativeStackScreenProps<RootStackParamList, 'WritingPractice'>;
export type TopicDetailScreenProps = NativeStackScreenProps<RootStackParamList, 'TopicDetail'>;
export type TopicFormScreenProps = NativeStackScreenProps<RootStackParamList, 'TopicForm'>;
