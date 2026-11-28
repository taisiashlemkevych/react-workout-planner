import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Exercise } from '../../workout/model/types';

export interface WorkoutPlan {
  name: string;
  goal: string;
  daysPerWeek: number;
}

interface PlanState {
  workouts: Exercise[];
  planDetails: WorkoutPlan | null;

  addWorkout: (workout: Exercise) => void;
  removeWorkout: (workoutId: number) => void;
  isWorkoutInPlan: (workoutId: number) => boolean;
  clearPlan: () => void;
  savePlan: (plan: WorkoutPlan) => void;
  deletePlan: () => void;
}

export const usePlanStore = create<PlanState>()(
  persist(
    (set, get) => ({
      workouts: [],
      planDetails: null,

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
          };
        }),

      removeWorkout: (workoutId) =>
        set((state) => ({
          workouts: state.workouts.filter(
            (workout) => workout.id !== workoutId,
          ),
        })),

      isWorkoutInPlan: (workoutId) =>
        get().workouts.some((workout) => workout.id === workoutId),

      clearPlan: () => set({ workouts: [] }),

      savePlan: (plan) => set({ planDetails: plan }),

      deletePlan: () =>
        set({
          planDetails: null,
          workouts: [],
        }),
    }),
    {
      name: 'workout-plan-storage',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
