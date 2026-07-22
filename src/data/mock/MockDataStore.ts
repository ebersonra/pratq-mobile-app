import {
  cloneSeed,
  seedCards,
  seedDailyActivity,
  seedLeaderboard,
  seedProfile,
  seedReviewStates,
  seedSubjects,
  seedTopics,
  seedWritingAttempts,
} from '../fixtures/seed';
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

export class MockDataStore {
  subjects: Subject[];
  topics: Topic[];
  cards: Card[];
  reviewStates: ReviewState[];
  profile: GamificationProfile;
  dailyActivity: DailyActivity;
  leaderboard: LeaderboardEntry[];
  writingAttempts: WritingAttempt[];
  answeredThisSession = new Set<string>();

  constructor() {
    this.subjects = [];
    this.topics = [];
    this.cards = [];
    this.reviewStates = [];
    this.profile = cloneSeed(seedProfile);
    this.dailyActivity = cloneSeed(seedDailyActivity);
    this.leaderboard = [];
    this.writingAttempts = [];
    this.reset();
  }

  reset() {
    this.subjects = cloneSeed(seedSubjects);
    this.topics = cloneSeed(seedTopics);
    this.cards = cloneSeed(seedCards);
    this.reviewStates = cloneSeed(seedReviewStates);
    this.profile = cloneSeed(seedProfile);
    this.dailyActivity = cloneSeed(seedDailyActivity);
    this.leaderboard = cloneSeed(seedLeaderboard);
    this.writingAttempts = cloneSeed(seedWritingAttempts);
    this.answeredThisSession.clear();
  }
}

let store: MockDataStore | null = null;

export function getMockStore(): MockDataStore {
  if (!store) {
    store = new MockDataStore();
  }
  return store;
}

export function resetMockStore() {
  getMockStore().reset();
}
