// Tiny localStorage-backed progress tracker. The data lives entirely in the
// user's browser - no backend, no accounts.

const STORAGE_KEY = "deutschtube.progress.v1";

export interface LessonProgress {
  startedAt: number;
  audioPlayed: boolean;
  exercisesCompleted: number;
  exercisesTotal: number;
  correctAnswers: number;
  lastVisited: number;
}

interface ProgressState {
  lessons: Record<string, LessonProgress>;
}

function readState(): ProgressState {
  if (typeof window === "undefined") return { lessons: {} };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { lessons: {} };
    const parsed = JSON.parse(raw) as ProgressState;
    if (!parsed || typeof parsed !== "object" || !parsed.lessons) {
      return { lessons: {} };
    }
    return parsed;
  } catch {
    return { lessons: {} };
  }
}

function writeState(state: ProgressState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // localStorage may be unavailable (private mode, quota); silently ignore.
  }
}

export function getLessonProgress(lessonId: string): LessonProgress | null {
  const state = readState();
  return state.lessons[lessonId] ?? null;
}

export function getAllProgress(): Record<string, LessonProgress> {
  return readState().lessons;
}

export function markVisited(lessonId: string, totalExercises: number): void {
  const state = readState();
  const existing = state.lessons[lessonId];
  state.lessons[lessonId] = {
    startedAt: existing?.startedAt ?? Date.now(),
    audioPlayed: existing?.audioPlayed ?? false,
    exercisesCompleted: existing?.exercisesCompleted ?? 0,
    exercisesTotal: totalExercises,
    correctAnswers: existing?.correctAnswers ?? 0,
    lastVisited: Date.now(),
  };
  writeState(state);
}

export function markAudioPlayed(lessonId: string): void {
  const state = readState();
  const existing = state.lessons[lessonId];
  if (!existing) return;
  existing.audioPlayed = true;
  writeState(state);
}

export function recordExerciseResult(
  lessonId: string,
  correct: boolean,
  totalExercises: number,
): void {
  const state = readState();
  const existing = state.lessons[lessonId] ?? {
    startedAt: Date.now(),
    audioPlayed: false,
    exercisesCompleted: 0,
    exercisesTotal: totalExercises,
    correctAnswers: 0,
    lastVisited: Date.now(),
  };
  existing.exercisesCompleted = Math.min(
    existing.exercisesCompleted + 1,
    totalExercises,
  );
  if (correct) existing.correctAnswers += 1;
  existing.exercisesTotal = totalExercises;
  existing.lastVisited = Date.now();
  state.lessons[lessonId] = existing;
  writeState(state);
}

export function resetLessonProgress(lessonId: string): void {
  const state = readState();
  delete state.lessons[lessonId];
  writeState(state);
}
