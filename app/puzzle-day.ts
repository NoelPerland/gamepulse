export const roundCount = 5;
const dayMs = 86_400_000;

export function puzzleDay(requested: string | string[] | undefined, now = new Date()) {
  const today = now.toISOString().slice(0, 10);
  if (typeof requested !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(requested)) return today;
  const time = Date.parse(requested);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === requested &&
    time <= Date.parse(today) && time >= Date.parse(today) - 30 * dayMs ? requested : today;
}

export function recentDays(today: string) {
  return Array.from({ length: 31 }, (_, index) =>
    new Date(Date.parse(today) - index * dayMs).toISOString().slice(0, 10));
}

export function puzzleKey(mode: string, day: string) {
  return "gamepulse-" + mode + "-v1-" + day;
}

export function readChoices(saved: string | null, mode: string): number[] {
  try {
    const value = JSON.parse(saved ?? "[]");
    if (Array.isArray(value) && value.length <= roundCount &&
        value.every(n => Number.isInteger(n) && n >= 0 && n < (mode === "duel" ? 2 : 3))) return value;
  } catch {}
  return [];
}
