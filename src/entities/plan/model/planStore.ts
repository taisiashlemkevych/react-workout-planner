import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Exercise } from '../../workout/model/types';

export interface WorkoutPlan {
  id: string;
  name: string;
  goal: string;
  daysPerWeek: number;
  workouts: Exercise[];
  completedWorkoutIds: number[];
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
  planId?: string;
  planName?: string;
}

export interface WorkoutCompletionInput {
  workoutId: number;
  workoutName: string;
  durationMinutes: number;
  sets: number;
  reps: number;
  notes: string;
  planId: string;
}

interface PlanState {
  plans: WorkoutPlan[];
  activePlanId: string | null;
  history: WorkoutHistoryEntry[];
  createPlan: (plan: Omit<WorkoutPlan, 'id' | 'workouts' | 'completedWorkoutIds'>) => void;
  updatePlan: (planId: string, details: Pick<WorkoutPlan, 'name' | 'goal' | 'daysPerWeek'>) => void;
  deletePlan: (planId: string) => void;
  setActivePlan: (planId: string) => void;
  addWorkout: (planId: string, workout: Exercise) => void;
  removeWorkout: (planId: string, workoutId: number) => void;
  clearPlan: (planId: string) => void;
  isWorkoutInPlan: (planId: string, workoutId: number) => boolean;
  recordWorkoutCompletion: (entry: WorkoutCompletionInput) => void;
  removeHistoryEntry: (entryId: string) => void;
}

const createId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export const usePlanStore = create<PlanState>()(
  persist(
    (set, get) => ({
      plans: [],
      activePlanId: null,
      history: [],

      createPlan: (details) => {
        const plan: WorkoutPlan = {
          ...details,
          id: createId(),
          workouts: [],
          completedWorkoutIds: [],
        };

        set((state) => ({
          plans: [...state.plans, plan],
          activePlanId: plan.id,
        }));
      },

      updatePlan: (planId, details) =>
        set((state) => ({
          plans: state.plans.map((plan) =>
            plan.id === planId ? { ...plan, ...details } : plan,
          ),
        })),

      deletePlan: (planId) =>
        set((state) => {
          const plans = state.plans.filter((plan) => plan.id !== planId);

          return {
            plans,
            activePlanId:
              state.activePlanId === planId ? plans[0]?.id ?? null : state.activePlanId,
          };
        }),

      setActivePlan: (planId) => set({ activePlanId: planId }),

      addWorkout: (planId, workout) =>
        set((state) => ({
          plans: state.plans.map((plan) => {
            if (plan.id !== planId || plan.workouts.some((item) => item.id === workout.id)) {
              return plan;
            }

            return {
              ...plan,
              workouts: [...plan.workouts, workout],
              completedWorkoutIds: plan.completedWorkoutIds.filter(
                (id) => id !== workout.id,
              ),
            };
          }),
        })),

      removeWorkout: (planId, workoutId) =>
        set((state) => ({
          plans: state.plans.map((plan) =>
            plan.id === planId
              ? {
                  ...plan,
                  workouts: plan.workouts.filter((workout) => workout.id !== workoutId),
                  completedWorkoutIds: plan.completedWorkoutIds.filter(
                    (id) => id !== workoutId,
                  ),
                }
              : plan,
          ),
        })),

      clearPlan: (planId) =>
        set((state) => ({
          plans: state.plans.map((plan) =>
            plan.id === planId
              ? { ...plan, workouts: [], completedWorkoutIds: [] }
              : plan,
          ),
        })),

      isWorkoutInPlan: (planId, workoutId) =>
        get().plans.find((plan) => plan.id === planId)?.workouts.some(
          (workout) => workout.id === workoutId,
        ) ?? false,

      recordWorkoutCompletion: (entry) =>
        set((state) => {
          const plan = state.plans.find((item) => item.id === entry.planId);

          return {
            history: [
              {
                ...entry,
                planName: plan?.name,
                id: `${entry.workoutId}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                completedAt: new Date().toISOString(),
              },
              ...state.history,
            ],
            plans: state.plans.map((item) =>
              item.id === entry.planId && !item.completedWorkoutIds.includes(entry.workoutId)
                ? {
                    ...item,
                    completedWorkoutIds: [...item.completedWorkoutIds, entry.workoutId],
                  }
                : item,
            ),
          };
        }),

      removeHistoryEntry: (entryId) =>
        set((state) => {
          const removedEntry = state.history.find((entry) => entry.id === entryId);

          if (!removedEntry) {
            return state;
          }

          const history = state.history.filter((entry) => entry.id !== entryId);

          return {
            history,
            plans: state.plans.map((plan) =>
              plan.id !== removedEntry.planId
                ? plan
                : {
                    ...plan,
                    completedWorkoutIds: plan.completedWorkoutIds.filter((workoutId) =>
                      history.some(
                        (entry) =>
                          entry.planId === plan.id && entry.workoutId === workoutId,
                      ),
                    ),
                  },
            ),
          };
        }),
    }),
    {
      name: 'workout-plan-storage',
      version: 2,
      storage: createJSONStorage(() => localStorage),
      migrate: (persistedState: unknown) => {
        const oldState = persistedState as {
          workouts?: Exercise[];
          planDetails?: { name: string; goal: string; daysPerWeek: number } | null;
          completedWorkoutIds?: number[];
          history?: WorkoutHistoryEntry[];
        };

        if (
          persistedState &&
          typeof persistedState === 'object' &&
          'plans' in persistedState
        ) {
          return persistedState as PlanState;
        }

        if (!oldState.planDetails && !oldState.workouts?.length) {
          return {
            plans: [],
            activePlanId: null,
            history: oldState.history ?? [],
          };
        }

        const id = createId();

        return {
          plans: [
            {
              id,
              name: oldState.planDetails?.name ?? 'My Workout Plan',
              goal: oldState.planDetails?.goal ?? 'My fitness goals',
              daysPerWeek: oldState.planDetails?.daysPerWeek ?? 3,
              workouts: oldState.workouts ?? [],
              completedWorkoutIds: oldState.completedWorkoutIds ?? [],
            },
          ],
          activePlanId: id,
          history: oldState.history ?? [],
        };
      },
    },
  ),
);
