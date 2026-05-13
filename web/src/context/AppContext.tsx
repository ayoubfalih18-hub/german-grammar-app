import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CefrLevel, UserProgress } from '../data/models';
import { allRules } from '../data/content';

interface AppState {
  darkMode: boolean;
  toggleDarkMode: () => void;
  progress: Record<string, UserProgress>;
  updateProgress: (ruleId: string, update: Partial<UserProgress>) => void;
  getProgress: (ruleId: string) => UserProgress | undefined;
  getLevelProgress: (level: CefrLevel) => { completed: number; total: number; avgScore: number };
  streak: number;
  dailyGoal: { completed: number; target: number };
  bookmarks: Set<string>;
  toggleBookmark: (ruleId: string) => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved === 'true';
  });

  const [progress, setProgress] = useState<Record<string, UserProgress>>(() => {
    const saved = localStorage.getItem('progress');
    return saved ? JSON.parse(saved) : {};
  });

  const [bookmarks, setBookmarks] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('bookmarks');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });

  useEffect(() => {
    localStorage.setItem('darkMode', String(darkMode));
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('progress', JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem('bookmarks', JSON.stringify([...bookmarks]));
  }, [bookmarks]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const updateProgress = (ruleId: string, update: Partial<UserProgress>) => {
    setProgress(prev => ({
      ...prev,
      [ruleId]: { ...prev[ruleId], ...update, ruleId } as UserProgress
    }));
  };

  const getProgress = (ruleId: string) => progress[ruleId];

  const getLevelProgress = (level: CefrLevel) => {
    const levelRules = allRules.filter(r => r.level === level);
    const completed = levelRules.filter(r => progress[r.id]?.isCompleted).length;
    const scores = levelRules
      .map(r => progress[r.id])
      .filter((p): p is UserProgress => !!p && p.exercisesTotal > 0)
      .map(p => p.correctAnswers / p.exercisesTotal);
    const avgScore = scores.length > 0 ? scores.reduce((a: number, b: number) => a + b, 0) / scores.length : 0;
    return { completed, total: levelRules.length, avgScore: Math.round(avgScore * 100) };
  };

  const completedDays = Object.values(progress).filter(p => p.isCompleted).length;
  const streak = Math.min(completedDays, 7);

  const dailyGoal = {
    completed: Object.values(progress).filter(p => {
      const today = new Date().toDateString();
      return p.lastPracticed && new Date(p.lastPracticed).toDateString() === today;
    }).length,
    target: 3
  };

  const toggleBookmark = (ruleId: string) => {
    setBookmarks(prev => {
      const next = new Set(prev);
      if (next.has(ruleId)) next.delete(ruleId);
      else next.add(ruleId);
      return next;
    });
  };

  return (
    <AppContext.Provider value={{
      darkMode, toggleDarkMode, progress, updateProgress, getProgress,
      getLevelProgress, streak, dailyGoal, bookmarks, toggleBookmark
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be within AppProvider');
  return ctx;
}
