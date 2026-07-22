import type {
  AnswerCardResponse,
  AnswerResult,
  Card,
  CardType,
  GamificationProfile,
  LeaderboardResponse,
  ReviewSession,
  Subject,
  Topic,
  WritingAttemptResponse,
  WritingPromptResponse,
} from '../../domain/types';
import type {
  GamificationRepository,
  ReviewRepository,
  SubjectRepository,
  TopicRepository,
  WritingRepository,
} from '../repositories/types';
import { getHttpClient } from './client';

export class HttpSubjectRepository implements SubjectRepository {
  async list(): Promise<Subject[]> {
    const { data } = await getHttpClient().get<Subject[]>('/subjects');
    return data;
  }

  async listTopics(subjectId: string): Promise<Topic[]> {
    const { data } = await getHttpClient().get<Topic[]>(`/subjects/${subjectId}/topics`);
    return data;
  }

  async create(input: { name: string; cardTemplate: CardType }): Promise<Subject> {
    const { data } = await getHttpClient().post<Subject>('/subjects', input);
    return data;
  }

  async createTopic(subjectId: string, input: { title: string; summary: string }): Promise<Topic> {
    const { data } = await getHttpClient().post<Topic>(`/subjects/${subjectId}/topics`, input);
    return data;
  }
}

export class HttpTopicRepository implements TopicRepository {
  async getById(id: string): Promise<Topic & { cards: Card[] }> {
    const { data } = await getHttpClient().get<Topic & { cards: Card[] }>(`/topics/${id}`);
    return data;
  }

  async createCard(
    topicId: string,
    input: Omit<Card, 'id' | 'topicId' | 'createdAt'>,
  ): Promise<Card> {
    const { data } = await getHttpClient().post<Card>(`/topics/${topicId}/cards`, input);
    return data;
  }

  async generateCards(topicId: string): Promise<Card[]> {
    const { data } = await getHttpClient().post<{ cards: Card[] }>(
      `/topics/${topicId}/cards/generate`,
      {},
    );
    return data.cards;
  }
}

export class HttpReviewRepository implements ReviewRepository {
  async getSession(): Promise<ReviewSession> {
    const { data } = await getHttpClient().get<ReviewSession>('/review/session');
    return data;
  }

  async answerCard(cardId: string, result: AnswerResult): Promise<AnswerCardResponse> {
    const { data } = await getHttpClient().post<AnswerCardResponse>(
      `/review/${cardId}/answer`,
      { result },
    );
    return data;
  }
}

export class HttpWritingRepository implements WritingRepository {
  async getPrompt(topicId?: string): Promise<WritingPromptResponse> {
    const { data } = await getHttpClient().post<WritingPromptResponse>('/writing/prompt', {
      topicId,
    });
    return data;
  }

  async submitAttempt(input: {
    prompt: string;
    originalText: string;
    topicId?: string;
    createCardFromError?: boolean;
  }): Promise<WritingAttemptResponse> {
    const { data } = await getHttpClient().post<WritingAttemptResponse>(
      '/writing/attempts',
      input,
    );
    return data;
  }
}

export class HttpGamificationRepository implements GamificationRepository {
  async getProfile(): Promise<GamificationProfile & { xpToday: number }> {
    const { data } = await getHttpClient().get<GamificationProfile & { xpToday: number }>(
      '/gamification/profile',
    );
    return data;
  }

  async getLeaderboard(): Promise<LeaderboardResponse> {
    const { data } = await getHttpClient().get<LeaderboardResponse>(
      '/gamification/leaderboard',
    );
    return data;
  }
}
