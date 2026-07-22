import { applySm2, initialReviewState } from '../../domain/sm2';
import {
  XP_CORRECT_CARD,
  XP_WRITING_SENTENCE,
  computeMasteryFromEaseFactors,
  recordActivity,
  todayDateString,
} from '../../domain/gamification';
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
import { MOCK_USER_ID } from '../../domain/types';
import type {
  GamificationRepository,
  ReviewRepository,
  SubjectRepository,
  TopicRepository,
  WritingRepository,
} from '../repositories/types';
import { getMockStore } from './MockDataStore';

function uuid(): string {
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function recalcTopicMastery(store: ReturnType<typeof getMockStore>, topicId: string) {
  const topic = store.topics.find((t) => t.id === topicId);
  if (!topic) return;
  const cardIds = store.cards.filter((c) => c.topicId === topicId).map((c) => c.id);
  const eases = store.reviewStates
    .filter((rs) => cardIds.includes(rs.cardId))
    .map((rs) => rs.easeFactor);
  topic.masteryLevel = computeMasteryFromEaseFactors(eases);
}

export class MockSubjectRepository implements SubjectRepository {
  async list(): Promise<Subject[]> {
    return [...getMockStore().subjects];
  }

  async listTopics(subjectId: string): Promise<Topic[]> {
    return getMockStore().topics.filter((t) => t.subjectId === subjectId);
  }

  async create(input: { name: string; cardTemplate: CardType }): Promise<Subject> {
    const store = getMockStore();
    const subject: Subject = {
      id: uuid(),
      userId: MOCK_USER_ID,
      name: input.name,
      cardTemplate: input.cardTemplate,
      createdAt: new Date().toISOString(),
    };
    store.subjects.push(subject);
    return subject;
  }

  async createTopic(subjectId: string, input: { title: string; summary: string }): Promise<Topic> {
    const store = getMockStore();
    const topic: Topic = {
      id: uuid(),
      subjectId,
      title: input.title,
      summary: input.summary,
      masteryLevel: 0,
      createdAt: new Date().toISOString(),
    };
    store.topics.push(topic);
    return topic;
  }
}

export class MockTopicRepository implements TopicRepository {
  async getById(id: string): Promise<Topic & { cards: Card[] }> {
    const store = getMockStore();
    const topic = store.topics.find((t) => t.id === id);
    if (!topic) throw new Error('Topic not found');
    const cards = store.cards.filter((c) => c.topicId === id);
    return { ...topic, cards };
  }

  async createCard(
    topicId: string,
    input: Omit<Card, 'id' | 'topicId' | 'createdAt'>,
  ): Promise<Card> {
    const store = getMockStore();
    const card: Card = {
      id: uuid(),
      topicId,
      ...input,
      createdAt: new Date().toISOString(),
    };
    store.cards.push(card);
    const init = initialReviewState();
    store.reviewStates.push({
      cardId: card.id,
      userId: MOCK_USER_ID,
      ...init,
    });
    recalcTopicMastery(store, topicId);
    return card;
  }

  async generateCards(topicId: string): Promise<Card[]> {
    await new Promise((r) => setTimeout(r, 600));
    const store = getMockStore();
    const topic = store.topics.find((t) => t.id === topicId);
    if (!topic) throw new Error('Topic not found');

    const templates: Omit<Card, 'id' | 'topicId' | 'createdAt'>[] = [
      {
        type: 'qa',
        front: `Explain a key idea from: ${topic.title}`,
        back: topic.summary.slice(0, 80),
        options: null,
        source: 'ai_generated',
      },
      {
        type: 'gap_fill',
        front: `Complete based on ${topic.title}: I ___ practicing every day.`,
        back: 'am',
        options: null,
        source: 'ai_generated',
      },
      {
        type: 'multiple_choice',
        front: `Which fits ${topic.title}?`,
        back: 'Option B',
        options: ['Option A', 'Option B', 'Option C', 'Option D'],
        source: 'ai_generated',
      },
      {
        type: 'true_false',
        front: `${topic.title} is only used for past events.`,
        back: 'False',
        options: null,
        source: 'ai_generated',
      },
      {
        type: 'qa',
        front: `Give one example sentence for ${topic.title}.`,
        back: 'Example from your notes.',
        options: null,
        source: 'ai_generated',
      },
    ];

    const created: Card[] = [];
    for (const t of templates) {
      created.push(await this.createCard(topicId, t));
    }
    return created;
  }
}

export class MockReviewRepository implements ReviewRepository {
  async getSession(): Promise<ReviewSession> {
    const store = getMockStore();
    const now = new Date();
    const due = store.reviewStates.filter(
      (rs) => new Date(rs.dueAt) <= now && !store.answeredThisSession.has(rs.cardId),
    );

    const cards = due
      .map((rs) => {
        const card = store.cards.find((c) => c.id === rs.cardId);
        if (!card) return null;
        const topic = store.topics.find((t) => t.id === card.topicId);
        const subject = store.subjects.find((s) => s.id === topic?.subjectId);
        return {
          card,
          topicTitle: topic?.title ?? '',
          subjectName: subject?.name ?? '',
          reviewState: {
            easeFactor: rs.easeFactor,
            intervalDays: rs.intervalDays,
            repetitions: rs.repetitions,
          },
        };
      })
      .filter(Boolean) as ReviewSession['cards'];

    return { cards, totalDue: cards.length };
  }

  async answerCard(cardId: string, result: AnswerResult): Promise<AnswerCardResponse> {
    const store = getMockStore();
    if (store.answeredThisSession.has(cardId)) {
      throw new Error('Card already answered this session');
    }
    const rs = store.reviewStates.find((r) => r.cardId === cardId);
    if (!rs) throw new Error('Review state not found');

    const next = applySm2({
      easeFactor: rs.easeFactor,
      intervalDays: rs.intervalDays,
      repetitions: rs.repetitions,
      result,
    });
    rs.easeFactor = next.easeFactor;
    rs.intervalDays = next.intervalDays;
    rs.repetitions = next.repetitions;
    rs.dueAt = next.dueAt;

    const card = store.cards.find((c) => c.id === cardId);
    if (card) recalcTopicMastery(store, card.topicId);

    store.answeredThisSession.add(cardId);

    const xpEarned = result === 'correct' ? XP_CORRECT_CARD : 0;
    if (xpEarned > 0) {
      store.dailyActivity.xpEarned += xpEarned;
      store.dailyActivity.cardsReviewed += 1;
    }
    const { profile } = recordActivity(store.profile, xpEarned);
    store.profile = profile;

    const lb = store.leaderboard.find((e) => e.userId === MOCK_USER_ID);
    if (lb && xpEarned > 0) lb.weeklyXp += xpEarned;

    return {
      cardId,
      result,
      nextDueAt: next.dueAt,
      intervalDays: next.intervalDays,
      easeFactor: next.easeFactor,
      xpEarned,
      profile: { ...store.profile },
    };
  }
}

export class MockWritingRepository implements WritingRepository {
  async getPrompt(topicId?: string): Promise<WritingPromptResponse> {
    const store = getMockStore();
    const topic = topicId
      ? store.topics.find((t) => t.id === topicId)
      : store.topics[Math.floor(Math.random() * store.topics.length)];

    if (topic) {
      return {
        prompt: `Write 2–3 sentences using ${topic.title}. Focus on clear, simple grammar.`,
        topicId: topic.id,
        topicTitle: topic.title,
      };
    }
    return {
      prompt: 'Write 2–3 sentences about your daily routine in English.',
      topicId: null,
      topicTitle: null,
    };
  }

  async submitAttempt(input: {
    prompt: string;
    originalText: string;
    topicId?: string;
    createCardFromError?: boolean;
  }): Promise<WritingAttemptResponse> {
    await new Promise((r) => setTimeout(r, 800));
    const store = getMockStore();
    const corrected = input.originalText.replace(/\bgo\b/gi, 'goes').trim();
    const explanation =
      corrected !== input.originalText.trim()
        ? 'Third person singular often needs -s on the verb.'
        : 'Nice work — your sentence structure looks good.';

    let generatedCard: Card | null = null;
    let masteryAdjusted = false;

    if (input.topicId && corrected !== input.originalText.trim()) {
      const topic = store.topics.find((t) => t.id === input.topicId);
      if (topic) {
        topic.masteryLevel = Math.max(0, topic.masteryLevel - 0.08);
        masteryAdjusted = true;
      }
    }

    if (input.createCardFromError && input.topicId && corrected !== input.originalText.trim()) {
      const topicRepo = new MockTopicRepository();
      generatedCard = await topicRepo.createCard(input.topicId, {
        type: 'qa',
        front: `Fix this pattern: "${input.originalText.slice(0, 60)}"`,
        back: corrected.slice(0, 80),
        options: null,
        source: 'from_writing_error',
      });
    }

    const attempt = {
      id: uuid(),
      userId: MOCK_USER_ID,
      topicId: input.topicId ?? null,
      prompt: input.prompt,
      originalText: input.originalText,
      correctedText: corrected,
      explanation,
      generatedCardId: generatedCard?.id ?? null,
      createdAt: new Date().toISOString(),
    };
    store.writingAttempts.push(attempt);

    const xpEarned = XP_WRITING_SENTENCE;
    store.dailyActivity.xpEarned += xpEarned;
    store.dailyActivity.sentencesWritten += 1;
    const { profile } = recordActivity(store.profile, xpEarned);
    store.profile = profile;

    const lb = store.leaderboard.find((e) => e.userId === MOCK_USER_ID);
    if (lb) lb.weeklyXp += xpEarned;

    return {
      attempt,
      masteryAdjusted,
      generatedCard,
      xpEarned,
      profile: { ...store.profile },
    };
  }
}

export class MockGamificationRepository implements GamificationRepository {
  async getProfile(): Promise<GamificationProfile & { xpToday: number }> {
    const store = getMockStore();
    const today = todayDateString();
    const xpToday =
      store.dailyActivity.date === today ? store.dailyActivity.xpEarned : 0;
    return { ...store.profile, xpToday };
  }

  async getLeaderboard(): Promise<LeaderboardResponse> {
    const store = getMockStore();
    const entries = [...store.leaderboard].sort((a, b) => a.rank - b.rank);
    const current = entries.find((e) => e.userId === MOCK_USER_ID);
    const monday = getWeekStart(new Date());
    return {
      league: store.profile.league,
      weekStart: monday,
      entries,
      currentUserRank: current?.rank ?? 0,
    };
  }
}

function getWeekStart(d: Date): string {
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  const monday = new Date(d);
  monday.setDate(d.getDate() + diff);
  return monday.toISOString().slice(0, 10);
}
