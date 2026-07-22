import type { AnswerResult } from './types';

export interface Sm2Input {
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  result: AnswerResult;
  now?: Date;
}

export interface Sm2Output {
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  dueAt: string;
}

const EASE_MIN = 1.3;
const EASE_MAX = 2.5;
const EASE_INC = 0.1;
const EASE_DEC = 0.2;

export function applySm2(input: Sm2Input): Sm2Output {
  const now = input.now ?? new Date();
  let { easeFactor, intervalDays, repetitions } = input;

  if (input.result === 'incorrect') {
    repetitions = 0;
    intervalDays = 1;
    easeFactor = Math.max(EASE_MIN, easeFactor - EASE_DEC);
  } else {
    repetitions += 1;
    if (repetitions === 1) {
      intervalDays = 1;
    } else if (repetitions === 2) {
      intervalDays = 6;
    } else {
      intervalDays = Math.max(1, Math.round(intervalDays * easeFactor));
    }
    easeFactor = Math.min(EASE_MAX, easeFactor + EASE_INC);
  }

  const due = new Date(now);
  due.setDate(due.getDate() + intervalDays);

  return {
    easeFactor,
    intervalDays,
    repetitions,
    dueAt: due.toISOString(),
  };
}

export function initialReviewState(now: Date = new Date()) {
  return {
    easeFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    dueAt: now.toISOString(),
  };
}
