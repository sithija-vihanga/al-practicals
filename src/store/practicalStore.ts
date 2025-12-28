import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserProgress, PracticalScore, DataPoint } from '@/types';

interface PracticalProgress {
  status: 'not_started' | 'in_progress' | 'completed';
  simulationScore?: number;
  quizScore?: number;
  graphScore?: number;
  completedAt?: string;
  attempts: number;
}

interface GraphSession {
  practicalId: string;
  points: DataPoint[];
  xLabel: string;
  yLabel: string;
  xUnit: string;
  yUnit: string;
  regression?: {
    slope: number;
    intercept: number;
    rSquared: number;
  };
}

interface PracticalState {
  // Progress tracking
  progress: Record<string, PracticalProgress>;

  // Graph sessions
  graphSessions: Record<string, GraphSession>;

  // Current practical being viewed
  currentPracticalId: string | null;

  // Actions
  startPractical: (practicalId: string) => void;
  completePractical: (practicalId: string, scores: Partial<PracticalScore>) => void;
  updateSimulationScore: (practicalId: string, score: number) => void;
  updateQuizScore: (practicalId: string, score: number) => void;

  // Graph actions
  saveGraphSession: (practicalId: string, session: Omit<GraphSession, 'practicalId'>) => void;
  getGraphSession: (practicalId: string) => GraphSession | null;
  clearGraphSession: (practicalId: string) => void;

  // Navigation
  setCurrentPractical: (practicalId: string | null) => void;

  // Reset
  resetProgress: () => void;

  // Getters
  getPracticalProgress: (practicalId: string) => PracticalProgress;
  getCompletedCount: (subject: 'physics' | 'chemistry') => number;
  getOverallProgress: () => { completed: number; total: number; percentage: number };
}

const defaultProgress: PracticalProgress = {
  status: 'not_started',
  attempts: 0,
};

export const usePracticalStore = create<PracticalState>()(
  persist(
    (set, get) => ({
      progress: {},
      graphSessions: {},
      currentPracticalId: null,

      startPractical: (practicalId) => {
        set((state) => ({
          progress: {
            ...state.progress,
            [practicalId]: {
              ...defaultProgress,
              ...state.progress[practicalId],
              status: 'in_progress',
              attempts: (state.progress[practicalId]?.attempts || 0) + 1,
            },
          },
          currentPracticalId: practicalId,
        }));
      },

      completePractical: (practicalId, scores) => {
        set((state) => ({
          progress: {
            ...state.progress,
            [practicalId]: {
              ...state.progress[practicalId],
              status: 'completed',
              simulationScore: scores.simulationScore ?? state.progress[practicalId]?.simulationScore,
              quizScore: scores.quizScore ?? state.progress[practicalId]?.quizScore,
              graphScore: scores.graphScore ?? state.progress[practicalId]?.graphScore,
              completedAt: new Date().toISOString(),
            },
          },
        }));
      },

      updateSimulationScore: (practicalId, score) => {
        set((state) => ({
          progress: {
            ...state.progress,
            [practicalId]: {
              ...defaultProgress,
              ...state.progress[practicalId],
              simulationScore: score,
            },
          },
        }));
      },

      updateQuizScore: (practicalId, score) => {
        set((state) => ({
          progress: {
            ...state.progress,
            [practicalId]: {
              ...defaultProgress,
              ...state.progress[practicalId],
              quizScore: score,
            },
          },
        }));
      },

      saveGraphSession: (practicalId, session) => {
        set((state) => ({
          graphSessions: {
            ...state.graphSessions,
            [practicalId]: {
              practicalId,
              ...session,
            },
          },
        }));
      },

      getGraphSession: (practicalId) => {
        return get().graphSessions[practicalId] || null;
      },

      clearGraphSession: (practicalId) => {
        set((state) => {
          const { [practicalId]: _, ...rest } = state.graphSessions;
          return { graphSessions: rest };
        });
      },

      setCurrentPractical: (practicalId) => {
        set({ currentPracticalId: practicalId });
      },

      resetProgress: () => {
        set({ progress: {}, graphSessions: {} });
      },

      getPracticalProgress: (practicalId) => {
        return get().progress[practicalId] || defaultProgress;
      },

      getCompletedCount: (subject) => {
        const prefix = subject === 'physics' ? 'phy-' : 'chem-';
        return Object.entries(get().progress).filter(
          ([id, prog]) => id.startsWith(prefix) && prog.status === 'completed'
        ).length;
      },

      getOverallProgress: () => {
        const progress = get().progress;
        const completed = Object.values(progress).filter(
          (p) => p.status === 'completed'
        ).length;
        const total = Object.keys(progress).length || 1;
        return {
          completed,
          total,
          percentage: Math.round((completed / total) * 100),
        };
      },
    }),
    {
      name: 'al-practicals-progress',
      partialize: (state) => ({
        progress: state.progress,
        graphSessions: state.graphSessions,
      }),
    }
  )
);
