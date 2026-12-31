// Exclusive IST calendar-day window. UTC bounds avoid unreliable device timezone assumptions.
export const GREETING_START = Date.parse('2026-12-31T18:30:00.000Z');
export const GREETING_END = Date.parse('2027-01-01T18:30:00.000Z');
export const GREETING_MS = 2500;
export function greetingDuration(now) {
  if (!Number.isFinite(now) || now < GREETING_START || now >= GREETING_END) return 0;
  return Math.min(GREETING_MS, GREETING_END-now);
}
