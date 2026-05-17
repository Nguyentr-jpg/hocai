"use client";

const KEY = "hocai_progress_v1";

export type LessonProgress = {
  videoWatched: boolean;
  quizScore: number | null;
  exerciseDone: boolean;
};

export type Progress = Record<number, LessonProgress>;

const emptyLesson = (): LessonProgress => ({
  videoWatched: false,
  quizScore: null,
  exerciseDone: false,
});

export function loadProgress(): Progress {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Progress) : {};
  } catch {
    return {};
  }
}

export function saveProgress(p: Progress) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(p));
}

export function updateLesson(
  day: number,
  patch: Partial<LessonProgress>
): Progress {
  const p = loadProgress();
  const cur = p[day] ?? emptyLesson();
  p[day] = { ...cur, ...patch };
  saveProgress(p);
  return p;
}

export function lessonCompleted(lp?: LessonProgress): boolean {
  if (!lp) return false;
  return lp.videoWatched && (lp.quizScore ?? 0) >= 2 && lp.exerciseDone;
}

export function resetProgress() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY);
}
