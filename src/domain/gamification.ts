import type { GamificationProfile } from './types';

export const XP_CORRECT_CARD = 10;
export const XP_WRITING_SENTENCE = 15;

export function todayDateString(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function addDays(dateStr: string, days: number): string {
  const d = new Date(`${dateStr}T12:00:00.000Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function daysBetween(from: string, to: string): number {
  const a = new Date(`${from}T12:00:00.000Z`).getTime();
  const b = new Date(`${to}T12:00:00.000Z`).getTime();
  return Math.round((b - a) / (24 * 60 * 60 * 1000));
}

export interface StreakUpdate {
  profile: GamificationProfile;
  streakAtRisk: boolean;
}

/** Atualiza streak ao registrar atividade no dia (mock — espelha ordem esperada da API). */
export function recordActivity(
  profile: GamificationProfile,
  xpDelta: number,
  now: Date = new Date(),
): StreakUpdate {
  const today = todayDateString(now);
  const last = profile.lastActivityDate;
  let currentStreak = profile.currentStreak;
  let longestStreak = profile.longestStreak;
  let streakFreezes = profile.streakFreezesAvailable;
  let streakAtRisk = false;

  if (last === today) {
    // mesmo dia — streak mantém
  } else if (last === addDays(today, -1)) {
    currentStreak += 1;
  } else {
    const gap = daysBetween(last, today);
    if (gap === 2 && streakFreezes > 0) {
      streakFreezes -= 1;
      currentStreak += 1;
    } else if (gap > 1) {
      currentStreak = 1;
    } else {
      currentStreak = 1;
    }
  }

  if (currentStreak > longestStreak) {
    longestStreak = currentStreak;
  }

  if (last !== today && last !== addDays(today, -1)) {
    streakAtRisk = true;
  }

  return {
    streakAtRisk,
    profile: {
      ...profile,
      xpTotal: profile.xpTotal + xpDelta,
      currentStreak,
      longestStreak,
      streakFreezesAvailable: streakFreezes,
      lastActivityDate: today,
    },
  };
}

export function computeMasteryFromEaseFactors(easeFactors: number[]): number {
  if (easeFactors.length === 0) return 0;
  const avg = easeFactors.reduce((a, b) => a + b, 0) / easeFactors.length;
  return Math.min(1, Math.max(0, (avg - 1.3) / (2.5 - 1.3)));
}
