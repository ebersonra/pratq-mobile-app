export type CardType = 'qa' | 'multiple_choice' | 'gap_fill' | 'true_false';
export type CardSource = 'manual' | 'ai_generated' | 'from_writing_error';
export type League = 'bronze' | 'prata' | 'ouro' | 'diamante';
export type AnswerResult = 'correct' | 'incorrect';

export interface Subject {
  id: string;
  userId: string;
  name: string;
  cardTemplate: CardType;
  createdAt: string;
}

export interface Topic {
  id: string;
  subjectId: string;
  title: string;
  summary: string;
  masteryLevel: number;
  createdAt: string;
}

export interface Card {
  id: string;
  topicId: string;
  type: CardType;
  front: string;
  back: string;
  options: string[] | null;
  source: CardSource;
  createdAt: string;
}

export interface ReviewState {
  cardId: string;
  userId: string;
  easeFactor: number;
  intervalDays: number;
  dueAt: string;
  repetitions: number;
}

export interface WritingAttempt {
  id: string;
  userId: string;
  topicId: string | null;
  prompt: string;
  originalText: string;
  correctedText: string;
  explanation: string;
  generatedCardId: string | null;
  createdAt: string;
}

export interface GamificationProfile {
  userId: string;
  xpTotal: number;
  league: League;
  currentStreak: number;
  longestStreak: number;
  streakFreezesAvailable: number;
  lastActivityDate: string;
}

export interface DailyActivity {
  userId: string;
  date: string;
  xpEarned: number;
  cardsReviewed: number;
  sentencesWritten: number;
}

export interface ReviewCardView {
  card: Card;
  topicTitle: string;
  subjectName: string;
  reviewState: Pick<ReviewState, 'easeFactor' | 'intervalDays' | 'repetitions'>;
}

export interface ReviewSession {
  cards: ReviewCardView[];
  totalDue: number;
}

export interface AnswerCardResponse {
  cardId: string;
  result: AnswerResult;
  nextDueAt: string;
  intervalDays: number;
  easeFactor: number;
  xpEarned: number;
  profile: GamificationProfile;
}

export interface WritingPromptResponse {
  prompt: string;
  topicId: string | null;
  topicTitle: string | null;
}

export interface WritingAttemptResponse {
  attempt: WritingAttempt;
  masteryAdjusted: boolean;
  generatedCard: Card | null;
  xpEarned: number;
  profile: GamificationProfile;
}

export interface LeaderboardEntry {
  userId: string;
  displayName: string;
  weeklyXp: number;
  rank: number;
  league: League;
}

export interface LeaderboardResponse {
  league: League;
  weekStart: string;
  entries: LeaderboardEntry[];
  currentUserRank: number;
}

export const MOCK_USER_ID = '00000000-0000-4000-8000-000000000001';
