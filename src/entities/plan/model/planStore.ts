import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Exercise } from '../../workout/model/types';

export interface WorkoutPlan {
  name: string;
  goal: string;
  daysPerWeek: number;
}

export interface WorkoutHistoryEntry {
  id: string;
  workoutId: number;
  workoutName: string;
  completedAt: string;
  durationMinutes: number;
  sets: number;
  reps: number;
  notes: string;
}

export interface WorkoutCompletionInput {
  workoutId: number;
  workoutName: string;
  durationMinutes: number;
  sets: number;
  reps: number;
  notes: string;
}

interface PlanState {
  workouts: Exercise[];
  planDetails: WorkoutPlan | null;
  completedWorkoutIds: number[];
  history: WorkoutHistoryEntry[];

  addWorkout: (workout: Exercise) => void;
  removeWorkout: (workoutId: number) => void;
  isWorkoutInPlan: (workoutId: number) => boolean;
  clearPlan: () => void;
  savePlan: (plan: WorkoutPlan) => void;
  deletePlan: () => void;
  completeWorkout: (workoutId: number) => void;
  recordWorkoutCompletion: (entry: WorkoutCompletionInput) => void;
}

export const usePlanStore = create<PlanState>()(
  persist(
    (set, get) => ({
      workouts: [],
      planDetails: null,
      completedWorkoutIds: [],
      history: [],

      addWorkout: (workout) =>
        set((state) => {
          const alreadyAdded = state.workouts.some(
            (item) => item.id === workout.id,
          );

          if (alreadyAdded) {
            return state;
          }

          return {
            workouts: [...state.workouts, workout],
            completedWorkoutIds: state.completedWorkoutIds.filter(
              (id) => id !== workout.id,
            ),
          };
        }),

      removeWorkout: (workoutId) =>
        set((state) => ({
          workouts: state.workouts.filter(
            (workout) => workout.id !== workoutId,
          ),
          completedWorkoutIds: state.completedWorkoutIds.filter(
            (id) => id !== workoutId,
          ),
        })),

      isWorkoutInPlan: (workoutId) =>
        get().workouts.some((workout) => workout.id === workoutId),

      clearPlan: () =>
        set({
          workouts: [],
          completedWorkoutIds: [],
        }),

      savePlan: (plan) => set({ planDetails: plan }),

      deletePlan: () =>
        set({
          planDetails: null,
          workouts: [],
          completedWorkoutIds: [],
        }),

      completeWorkout: (workoutId) =>
        set((state) => ({
          completedWorkoutIds: state.completedWorkoutIds.includes(workoutId)
            ? state.completedWorkoutIds
            : [...state.completedWorkoutIds, workoutId],
        })),

      recordWorkoutCompletion: (entry) =>
        set((state) => ({
          history: [
            {
              ...entry,
              id: `${entry.workoutId}-${Date.now()}-${Math.random()
                .toString(36)
                .slice(2, 8)}`,
              completedAt: new Date().toISOString(),
            },
            ...state.history,
          ],
          completedWorkoutIds: state.completedWorkoutIds.includes(
            entry.workoutId,
          )
            ? state.completedWorkoutIds
            : [...state.completedWorkoutIds, entry.workoutId],
        })),
    }),
    {
      name: 'workout-plan-storage',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
