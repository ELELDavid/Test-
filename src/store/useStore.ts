import { create } from 'zustand';
import { User, Course, Progress, Achievement, Language } from '../types';

interface AppState {
  user: User | null;
  currentLanguage: Language;
  currentCourse: Course | null;
  progress: Progress[];
  achievements: Achievement[];
  dailyStudyMinutes: number;
  streakDays: number;
  
  setUser: (user: User | null) => void;
  setCurrentLanguage: (language: Language) => void;
  setCurrentCourse: (course: Course | null) => void;
  addProgress: (progress: Progress) => void;
  updateProgress: (moduleId: string, completedCount: number, accuracy: number) => void;
  addAchievement: (achievement: Achievement) => void;
  setDailyStudyMinutes: (minutes: number) => void;
  setStreakDays: (days: number) => void;
  incrementStreak: () => void;
  resetStreak: () => void;
  logout: () => void;
}

const useStore = create<AppState>((set) => ({
  user: null,
  currentLanguage: 'english',
  currentCourse: null,
  progress: [],
  achievements: [],
  dailyStudyMinutes: 0,
  streakDays: 0,
  
  setUser: (user) => set({ user }),
  
  setCurrentLanguage: (language) => set({ currentLanguage: language }),
  
  setCurrentCourse: (course) => set({ currentCourse: course }),
  
  addProgress: (progress) => set((state) => ({
    progress: [...state.progress, progress],
  })),
  
  updateProgress: (moduleId, completedCount, accuracy) => set((state) => ({
    progress: state.progress.map((p) =>
      p.module_id === moduleId
        ? { ...p, completed_count: completedCount, accuracy, last_studied_at: new Date().toISOString() }
        : p
    ),
  })),
  
  addAchievement: (achievement) => set((state) => {
    const exists = state.achievements.some((a) => a.badge_id === achievement.badge_id);
    if (exists) return state;
    return { achievements: [...state.achievements, achievement] };
  }),
  
  setDailyStudyMinutes: (minutes) => set({ dailyStudyMinutes: minutes }),
  
  setStreakDays: (days) => set({ streakDays: days }),
  
  incrementStreak: () => set((state) => ({ streakDays: state.streakDays + 1 })),
  
  resetStreak: () => set({ streakDays: 0 }),
  
  logout: () => set({
    user: null,
    currentCourse: null,
    progress: [],
    achievements: [],
    dailyStudyMinutes: 0,
    streakDays: 0,
  }),
}));

export default useStore;
