/*
  Build-in-public counter for the 681-day run toward EDISS 2028.
  IMPORTANT (CLAUDE.md §CONTENT): STUDY_DAY is Taj's logged study-day count, NOT
  elapsed calendar days. Do not compute it from a date. Taj edits this value by
  hand as she logs days. The run began 25 Jan 2026.
*/

export const JOURNEY_LENGTH = 681;

/** Taj updates this by hand. Currently Day 32 of 681. */
export const STUDY_DAY = 32;

export function journeyDayPadded(day: number = STUDY_DAY): string {
  return String(day).padStart(2, "0");
}
