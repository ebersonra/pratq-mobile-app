import { applySm2, initialReviewState } from '../src/domain/sm2';
import { recordActivity, computeMasteryFromEaseFactors } from '../src/domain/gamification';
import type { GamificationProfile } from '../src/domain/types';
import { MOCK_USER_ID } from '../src/domain/types';

describe('applySm2', () => {
  const base = { ...initialReviewState(), easeFactor: 2.5, intervalDays: 1, repetitions: 2 };
  const now = new Date('2026-07-22T12:00:00.000Z');

  it('resets on incorrect', () => {
    const out = applySm2({ ...base, result: 'incorrect', now });
    expect(out.repetitions).toBe(0);
    expect(out.intervalDays).toBe(1);
    expect(out.easeFactor).toBe(2.3);
  });

  it('advances on correct second repetition', () => {
    const out = applySm2({
      easeFactor: 2.5,
      intervalDays: 1,
      repetitions: 1,
      result: 'correct',
      now,
    });
    expect(out.repetitions).toBe(2);
    expect(out.intervalDays).toBe(6);
  });
});

describe('gamification', () => {
  const profile: GamificationProfile = {
    userId: MOCK_USER_ID,
    xpTotal: 100,
    league: 'bronze',
    currentStreak: 3,
    longestStreak: 3,
    streakFreezesAvailable: 1,
    lastActivityDate: '2026-07-21',
  };

  it('increments streak on consecutive day', () => {
    const { profile: next } = recordActivity(profile, 10, new Date('2026-07-22T10:00:00.000Z'));
    expect(next.currentStreak).toBe(4);
    expect(next.xpTotal).toBe(110);
  });

  it('computes mastery from ease factors', () => {
    expect(computeMasteryFromEaseFactors([2.5, 2.5])).toBeCloseTo(1, 1);
    expect(computeMasteryFromEaseFactors([1.3])).toBeCloseTo(0, 2);
  });
});
