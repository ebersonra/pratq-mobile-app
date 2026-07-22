import { getDataSource } from '../config/env';
import type { Repositories } from '../data/repositories/types';
import {
  HttpGamificationRepository,
  HttpReviewRepository,
  HttpSubjectRepository,
  HttpTopicRepository,
  HttpWritingRepository,
} from '../data/http/httpRepositories';
import {
  MockGamificationRepository,
  MockReviewRepository,
  MockSubjectRepository,
  MockTopicRepository,
  MockWritingRepository,
} from '../data/mock/mockRepositories';

export function createRepositories(mode = getDataSource()): Repositories {
  if (mode === 'http') {
    return {
      subjects: new HttpSubjectRepository(),
      topics: new HttpTopicRepository(),
      review: new HttpReviewRepository(),
      writing: new HttpWritingRepository(),
      gamification: new HttpGamificationRepository(),
    };
  }

  return {
    subjects: new MockSubjectRepository(),
    topics: new MockTopicRepository(),
    review: new MockReviewRepository(),
    writing: new MockWritingRepository(),
    gamification: new MockGamificationRepository(),
  };
}
