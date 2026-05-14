import type { Lesson } from "../types";

// Rough reading-time estimate: a learner reads ~110 wpm of unfamiliar German
// (slower than native English ~250 wpm). Use 130 wpm as a friendly midpoint
// for the "duration" displayed on each thumbnail.
const WORDS_PER_MIN = 130;

export function lessonWordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function formatDuration(words: number): string {
  const totalSec = Math.max(60, Math.round((words / WORDS_PER_MIN) * 60));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function lessonDuration(lesson: Lesson): string {
  return formatDuration(lessonWordCount(lesson.text));
}

export function timeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const min = Math.floor(diff / 60000);
  if (min < 1) return "just now";
  if (min < 60) return `${min} min ago`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} hour${h === 1 ? "" : "s"} ago`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d} day${d === 1 ? "" : "s"} ago`;
  return `${Math.floor(d / 30)} month${d < 60 ? "" : "s"} ago`;
}

export function shuffleSeed<T>(items: T[], seed: string): T[] {
  // Stable pseudo-random sort so the "related lessons" list looks varied but
  // doesn't change on every render.
  const arr = [...items];
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h * 31 + seed.charCodeAt(i)) | 0;
  }
  return arr
    .map((value, idx) => ({ value, key: ((h ^ idx) * 9301 + 49297) & 0xffff }))
    .sort((a, b) => a.key - b.key)
    .map(({ value }) => value);
}
