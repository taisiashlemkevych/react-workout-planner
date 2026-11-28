import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Exercise } from '../../workout/model/types';

interface PlanState {
  workouts: Exercise[];
  addWorkout: (workout: Exercise) => void;
  removeWorkout: (workoutId: number) => void;
  isWorkoutInPlan: (workoutId: number) => boolean;
  clearPlan: () => void;
}

export const usePlanStore = create<PlanState>()(
  persist(
    (set, get) => ({
      workouts: [],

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
    }),
    {
      name: 'workout-plan-storage',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
