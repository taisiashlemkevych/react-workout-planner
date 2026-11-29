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
  completedWorkoutIds: number[];

  addWorkout: (workout: Exercise) => void;
  removeWorkout: (workoutId: number) => void;
  isWorkoutInPlan: (workoutId: number) => boolean;
  clearPlan: () => void;
  savePlan: (plan: WorkoutPlan) => void;
  deletePlan: () => void;
  completeWorkout: (workoutId: number) => void;
}

export const usePlanStore = create<PlanState>()(
  persist(
    (set, get) => ({
      workouts: [],
      planDetails: null,
      completedWorkoutIds: [],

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
    }),
    {
      name: 'workout-plan-storage',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
