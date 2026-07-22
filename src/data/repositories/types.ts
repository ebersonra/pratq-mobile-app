import type {
  AnswerCardResponse,
  AnswerResult,
  Card,
  GamificationProfile,
  LeaderboardResponse,
  ReviewSession,
  Subject,
  Topic,
  WritingAttemptResponse,
  WritingPromptResponse,
} from '../../domain/types';
import type { CardType } from '../../domain/types';

export interface SubjectRepository {
  list(): Promise<Subject[]>;
  listTopics(subjectId: string): Promise<Topic[]>;
  create(input: { name: string; cardTemplate: CardType }): Promise<Subject>;
  createTopic(subjectId: string, input: { title: string; summary: string }): Promise<Topic>;
}

export interface TopicRepository {
  getById(id: string): Promise<Topic & { cards: Card[] }>;
  createCard(
    topicId: string,
    input: Omit<Card, 'id' | 'topicId' | 'createdAt'>,
  ): Promise<Card>;
  generateCards(topicId: string): Promise<Card[]>;
}

export interface ReviewRepository {
  getSession(): Promise<ReviewSession>;
  answerCard(cardId: string, result: AnswerResult): Promise<AnswerCardResponse>;
}

export interface WritingRepository {
  getPrompt(topicId?: string): Promise<WritingPromptResponse>;
  submitAttempt(input: {
    prompt: string;
    originalText: string;
    topicId?: string;
    createCardFromError?: boolean;
  }): Promise<WritingAttemptResponse>;
}

export interface GamificationRepository {
  getProfile(): Promise<GamificationProfile & { xpToday: number }>;
  getLeaderboard(): Promise<LeaderboardResponse>;
}

export interface Repositories {
  subjects: SubjectRepository;
  topics: TopicRepository;
  review: ReviewRepository;
  writing: WritingRepository;
  gamification: GamificationRepository;
}
