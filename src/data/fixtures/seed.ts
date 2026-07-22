import type {
  Card,
  DailyActivity,
  GamificationProfile,
  LeaderboardEntry,
  ReviewState,
  Subject,
  Topic,
  WritingAttempt,
} from '../../domain/types';
import { MOCK_USER_ID } from '../../domain/types';

const now = new Date();
const today = now.toISOString().slice(0, 10);

export const seedSubjects: Subject[] = [
  {
    id: 'sub-english-1',
    userId: MOCK_USER_ID,
    name: 'Inglês',
    cardTemplate: 'qa',
    createdAt: '2026-01-10T10:00:00.000Z',
  },
];

export const seedTopics: Topic[] = [
  {
    id: 'top-sp-1',
    subjectId: 'sub-english-1',
    title: 'Simple Present',
    summary: 'Hábitos e rotinas. Forma: subject + base verb (+s na 3ª pessoa).',
    masteryLevel: 0.55,
    createdAt: '2026-01-11T10:00:00.000Z',
  },
  {
    id: 'top-pc-1',
    subjectId: 'sub-english-1',
    title: 'Present Continuous',
    summary: 'Ações em progresso: am/is/are + verb-ing.',
    masteryLevel: 0.42,
    createdAt: '2026-01-12T10:00:00.000Z',
  },
  {
    id: 'top-tobe-1',
    subjectId: 'sub-english-1',
    title: 'Verb To Be',
    summary: 'am, is, are — identidade, localização, descrição.',
    masteryLevel: 0.78,
    createdAt: '2026-01-13T10:00:00.000Z',
  },
  {
    id: 'top-past-1',
    subjectId: 'sub-english-1',
    title: 'Simple Past',
    summary: 'Ações concluídas no passado; verbos regulares + -ed.',
    masteryLevel: 0.35,
    createdAt: '2026-01-14T10:00:00.000Z',
  },
];

export const seedCards: Card[] = [
  {
    id: 'card-1',
    topicId: 'top-sp-1',
    type: 'qa',
    front: 'When do we use Simple Present?',
    back: 'For habits, routines, and general truths.',
    options: null,
    source: 'manual',
    createdAt: '2026-01-11T11:00:00.000Z',
  },
  {
    id: 'card-2',
    topicId: 'top-sp-1',
    type: 'gap_fill',
    front: 'She ___ (work) in a hospital.',
    back: 'works',
    options: null,
    source: 'manual',
    createdAt: '2026-01-11T11:01:00.000Z',
  },
  {
    id: 'card-3',
    topicId: 'top-sp-1',
    type: 'multiple_choice',
    front: 'Choose the correct form: They ___ soccer every weekend.',
    back: 'play',
    options: ['plays', 'play', 'playing', 'played'],
    source: 'ai_generated',
    createdAt: '2026-01-11T11:02:00.000Z',
  },
  {
    id: 'card-4',
    topicId: 'top-pc-1',
    type: 'qa',
    front: 'Structure of Present Continuous?',
    back: 'Subject + am/is/are + verb-ing',
    options: null,
    source: 'manual',
    createdAt: '2026-01-12T11:00:00.000Z',
  },
  {
    id: 'card-5',
    topicId: 'top-pc-1',
    type: 'true_false',
    front: '"I am study now" is grammatically correct.',
    back: 'False — should be "I am studying now".',
    options: null,
    source: 'manual',
    createdAt: '2026-01-12T11:01:00.000Z',
  },
  {
    id: 'card-6',
    topicId: 'top-pc-1',
    type: 'gap_fill',
    front: 'Look! It ___ (rain) outside.',
    back: 'is raining',
    options: null,
    source: 'ai_generated',
    createdAt: '2026-01-12T11:02:00.000Z',
  },
  {
    id: 'card-7',
    topicId: 'top-tobe-1',
    type: 'multiple_choice',
    front: 'We ___ students.',
    back: 'are',
    options: ['am', 'is', 'are', 'be'],
    source: 'manual',
    createdAt: '2026-01-13T11:00:00.000Z',
  },
  {
    id: 'card-8',
    topicId: 'top-tobe-1',
    type: 'qa',
    front: 'Negative of "She is tired"?',
    back: 'She is not tired. / She isn\'t tired.',
    options: null,
    source: 'manual',
    createdAt: '2026-01-13T11:01:00.000Z',
  },
  {
    id: 'card-9',
    topicId: 'top-past-1',
    type: 'gap_fill',
    front: 'Yesterday I ___ (visit) my grandparents.',
    back: 'visited',
    options: null,
    source: 'manual',
    createdAt: '2026-01-14T11:00:00.000Z',
  },
  {
    id: 'card-10',
    topicId: 'top-past-1',
    type: 'true_false',
    front: 'Regular past tense often adds -ed to the base verb.',
    back: 'True',
    options: null,
    source: 'manual',
    createdAt: '2026-01-14T11:01:00.000Z',
  },
  {
    id: 'card-11',
    topicId: 'top-sp-1',
    type: 'true_false',
    front: 'He go to school every day. (correct sentence)',
    back: 'False — He goes to school every day.',
    options: null,
    source: 'from_writing_error',
    createdAt: '2026-01-15T11:00:00.000Z',
  },
  {
    id: 'card-12',
    topicId: 'top-pc-1',
    type: 'multiple_choice',
    front: 'Right now, she ___ dinner.',
    back: 'is cooking',
    options: ['cook', 'cooks', 'is cooking', 'cooked'],
    source: 'ai_generated',
    createdAt: '2026-01-15T11:01:00.000Z',
  },
];

function dueToday(): string {
  return now.toISOString();
}

function dueLater(): string {
  const d = new Date(now);
  d.setDate(d.getDate() + 3);
  return d.toISOString();
}

export const seedReviewStates: ReviewState[] = seedCards.map((card, i) => ({
  cardId: card.id,
  userId: MOCK_USER_ID,
  easeFactor: 2.0 + (i % 3) * 0.15,
  intervalDays: i < 8 ? 0 : 3,
  dueAt: i < 8 ? dueToday() : dueLater(),
  repetitions: i % 4,
}));

export const seedProfile: GamificationProfile = {
  userId: MOCK_USER_ID,
  xpTotal: 1240,
  league: 'prata',
  currentStreak: 5,
  longestStreak: 12,
  streakFreezesAvailable: 1,
  lastActivityDate: today,
};

export const seedDailyActivity: DailyActivity = {
  userId: MOCK_USER_ID,
  date: today,
  xpEarned: 30,
  cardsReviewed: 3,
  sentencesWritten: 1,
};

export const seedLeaderboard: LeaderboardEntry[] = [
  { userId: 'u-2', displayName: 'Marina', weeklyXp: 420, rank: 1, league: 'prata' },
  { userId: MOCK_USER_ID, displayName: 'Você', weeklyXp: 380, rank: 2, league: 'prata' },
  { userId: 'u-3', displayName: 'Lucas', weeklyXp: 350, rank: 3, league: 'prata' },
  { userId: 'u-4', displayName: 'Ana', weeklyXp: 290, rank: 4, league: 'prata' },
  { userId: 'u-5', displayName: 'Pedro', weeklyXp: 210, rank: 5, league: 'prata' },
];

export const seedWritingAttempts: WritingAttempt[] = [];

export function cloneSeed<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}
