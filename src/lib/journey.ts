/** Day counter for the 681-day field log. Day 1 = 2026-01-25 (local time). */

export const JOURNEY_LENGTH = 681;

const START = new Date(2026, 0, 25);

export function journeyDay(now: Date = new Date()): number {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const elapsed = Math.floor((today.getTime() - START.getTime()) / 86_400_000) + 1;
  return Math.min(JOURNEY_LENGTH, Math.max(1, elapsed));
}

export function journeyDayPadded(now: Date = new Date()): string {
  return String(journeyDay(now)).padStart(3, "0");
}
