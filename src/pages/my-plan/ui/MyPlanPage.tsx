import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  usePlanStore,
} from '../../../entities/plan/model/planStore';
import {
  planSchema,
  type PlanFormValues,
} from '../../../entities/plan/model/planSchema';
import { WorkoutCompletionForm } from '../../../features/complete-workout/ui/WorkoutCompletionForm';
import type { CompletionFormValues } from '../../../features/complete-workout/model/completionSchema';
import { FormField } from '../../../shared/ui/form/FormField';
import { FormActions } from '../../../shared/ui/form/FormActions';
import { Toast } from '../../../shared/ui/toast/Toast';

import './MyPlanPage.scss';

const FALLBACK_WORKOUT_IMAGE =
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80';

type Confirmation =
  | { type: 'workout'; workoutId: number; workoutName: string }
  | { type: 'clear' }
  | { type: 'plan' }
  | null;

function MyPlanPage() {
  const plans = usePlanStore((state) => state.plans);
  const activePlanId = usePlanStore((state) => state.activePlanId);
  const createPlan = usePlanStore((state) => state.createPlan);
  const updatePlan = usePlanStore((state) => state.updatePlan);
  const deletePlan = usePlanStore((state) => state.deletePlan);
  const setActivePlan = usePlanStore((state) => state.setActivePlan);
  const removeWorkout = usePlanStore((state) => state.removeWorkout);
  const clearPlan = usePlanStore((state) => state.clearPlan);
  const recordWorkoutCompletion = usePlanStore(
    (state) => state.recordWorkoutCompletion,
  );

  const activePlan = plans.find((plan) => plan.id === activePlanId) ?? null;
  const workouts = activePlan?.workouts ?? [];
  const completedWorkoutIds = activePlan?.completedWorkoutIds ?? [];

  const [activeWorkoutId, setActiveWorkoutId] = useState<number | null>(null);
  const [confirmation, setConfirmation] = useState<Confirmation>(null);
  const [toastMessage, setToastMessage] = useState('');
  const [isEditing, setIsEditing] = useState(plans.length === 0);
  const [editingPlanId, setEditingPlanId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PlanFormValues>({
    resolver: zodResolver(planSchema),
    defaultValues: { name: '', goal: '', daysPerWeek: 3 },
  });

  useEffect(() => {
    if (!toastMessage) return;

    const timeoutId = window.setTimeout(() => {
      setToastMessage('');
    }, 3000);

    return () => window.clearTimeout(timeoutId);
  }, [toastMessage]);

  const startCreate = () => {
    setEditingPlanId(null);
    reset({ name: '', goal: '', daysPerWeek: 3 });
    setIsEditing(true);
  };

  const handleEdit = () => {
    if (!activePlan) return;

    setEditingPlanId(activePlan.id);
    reset({
      name: activePlan.name,
      goal: activePlan.goal,
      daysPerWeek: activePlan.daysPerWeek,
    });
    setIsEditing(true);
  };

  const handleCancel = () => {
    if (!activePlan && plans.length === 0) return;

    if (editingPlanId) {
      const editedPlan = plans.find((plan) => plan.id === editingPlanId);
      if (editedPlan) {
        reset({
          name: editedPlan.name,
          goal: editedPlan.goal,
          daysPerWeek: editedPlan.daysPerWeek,
        });
      }
    } else if (activePlan) {
      reset({
        name: activePlan.name,
        goal: activePlan.goal,
        daysPerWeek: activePlan.daysPerWeek,
      });
    }

    setEditingPlanId(null);
    setIsEditing(false);
  };

  const onSubmit = (data: PlanFormValues) => {
    const details = {
      name: data.name.trim(),
      goal: data.goal.trim(),
      daysPerWeek: data.daysPerWeek,
    };

    if (editingPlanId) {
      updatePlan(editingPlanId, details);
      setActivePlan(editingPlanId);
      setToastMessage('Your workout plan has been updated successfully.');
    } else {
      createPlan(details);
      setToastMessage('Your workout plan has been created successfully.');
    }

    setEditingPlanId(null);
    setIsEditing(false);
  };

  const handleConfirmDelete = () => {
    if (!confirmation || !activePlan) return;

    if (confirmation.type === 'workout') {
      removeWorkout(activePlan.id, confirmation.workoutId);
      setToastMessage('Exercise has been removed from your plan.');
    }

    if (confirmation.type === 'clear') {
      clearPlan(activePlan.id);
      setToastMessage('All exercises have been removed from your plan.');
    }

    if (confirmation.type === 'plan') {
      deletePlan(activePlan.id);
      setActiveWorkoutId(null);
      setEditingPlanId(null);
      setIsEditing(false);
      setToastMessage('Your workout plan has been deleted.');
    }

    setActiveWorkoutId(null);
    setConfirmation(null);
  };

  const handleWorkoutComplete = (
    workoutId: number,
    workoutName: string,
    data: CompletionFormValues,
  ) => {
    if (!activePlan) return;

    recordWorkoutCompletion({
      planId: activePlan.id,
      workoutId,
      workoutName,
      durationMinutes: data.durationMinutes,
      sets: data.sets,
      reps: data.reps,
      notes: data.notes.trim(),
    });

    setActiveWorkoutId(null);
    setToastMessage(
      'Workout completed! Your results have been saved to workout history.',
    );
  };

  const confirmationTitle =
    confirmation?.type === 'plan'
      ? 'Delete workout plan?'
      : confirmation?.type === 'clear'
        ? 'Clear exercise list?'
        : 'Remove exercise?';

  const confirmationMessage =
    confirmation?.type === 'plan'
      ? 'Are you sure you want to delete this plan and its exercises? This action cannot be undone.'
      : confirmation?.type === 'clear'
        ? 'Are you sure you want to remove all exercises from this plan?'
        : confirmation?.type === 'workout'
          ? `Are you sure you want to remove "${confirmation.workoutName}" from this plan?`
          : '';

  return (
    <section className="my-plan">
      {toastMessage && (
        <Toast
          message={toastMessage}
          onClose={() => setToastMessage('')}
        />
      )}

      {confirmation && (
        <div
          className="my-plan__modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setConfirmation(null);
            }
          }}
        >
          <div
            className="my-plan__modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="my-plan-confirmation-title"
            aria-describedby="my-plan-confirmation-description"
          >
            <h2 className="my-plan__modal-title" id="my-plan-confirmation-title">
              {confirmationTitle}
            </h2>
            <p
              className="my-plan__modal-message"
              id="my-plan-confirmation-description"
            >
              {confirmationMessage}
            </p>
            <div className="my-plan__modal-actions">
              <button
                className="my-plan__cancel-button"
                type="button"
                onClick={() => setConfirmation(null)}
              >
                Cancel
              </button>
              <button
                className="my-plan__delete-button"
                type="button"
                onClick={handleConfirmDelete}
              >
                Yes, delete
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="my-plan__header">
        <div>
          <h1 className="my-plan__title">My Workout Plans</h1>
          <p className="my-plan__subtitle">
            Manage your personal training plans and selected exercises.
          </p>
        </div>
        <button
          className="my-plan__save-button"
          type="button"
          onClick={startCreate}
        >
          + Create plan
        </button>
      </div>

      {plans.length > 0 && (
        <div className="my-plan__plans-list">
          {plans.map((plan) => (
            <button
              className={`my-plan__plan-tab ${plan.id === activePlanId ? 'my-plan__plan-tab--active' : ''}`}
              key={plan.id}
              type="button"
              onClick={() => {
                setActivePlan(plan.id);
                setActiveWorkoutId(null);
                setIsEditing(false);
                setEditingPlanId(null);
              }}
            >
              {plan.name}
            </button>
          ))}
        </div>
      )}

      {isEditing ? (
        <form
          className="my-plan__form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <h2 className="my-plan__form-title">
            {editingPlanId ? 'Edit your plan' : 'Create your workout plan'}
          </h2>

          <FormField
            id="plan-name"
            label="Plan name"
            error={errors.name?.message}
            className="my-plan__form-field"
            errorClassName="my-plan__error"
          >
            <input
              id="plan-name"
              type="text"
              placeholder="e.g. My Fitness Journey"
              {...register('name')}
            />
          </FormField>

          <FormField
            id="plan-goal"
            label="Training goal"
            error={errors.goal?.message}
            className="my-plan__form-field"
            errorClassName="my-plan__error"
          >
            <textarea
              id="plan-goal"
              rows={3}
              placeholder="Describe what you want to achieve..."
              {...register('goal')}
            />
          </FormField>

          <FormField
            id="plan-days"
            label="Training days per week"
            error={errors.daysPerWeek?.message}
            className="my-plan__form-field"
            errorClassName="my-plan__error"
          >
            <select
              id="plan-days"
              {...register('daysPerWeek', { valueAsNumber: true })}
            >
              {[1, 2, 3, 4, 5, 6, 7].map((days) => (
                <option key={days} value={days}>
                  {days} {days === 1 ? 'day' : 'days'}
                </option>
              ))}
            </select>
          </FormField>

          <FormActions className="my-plan__form-actions">
            <button
              className="my-plan__save-button"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving...' : 'Save plan'}
            </button>
            {(editingPlanId || activePlan) && (
              <button
                className="my-plan__cancel-button"
                type="button"
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}
          </FormActions>
        </form>
      ) : activePlan ? (
        <>
          <div className="my-plan__details">
            <div>
              <p className="my-plan__details-label">Your training plan</p>
              <h2>{activePlan.name}</h2>
              <p className="my-plan__goal">{activePlan.goal}</p>
              <p className="my-plan__schedule">
                {activePlan.daysPerWeek}{' '}
                {activePlan.daysPerWeek === 1 ? 'training day' : 'training days'}
                {' '}per week
              </p>
            </div>
            <div className="my-plan__details-actions">
              <button
                className="my-plan__edit-button"
                type="button"
                onClick={handleEdit}
              >
                Edit plan
              </button>
              <button
                className="my-plan__delete-button"
                type="button"
                onClick={() => setConfirmation({ type: 'plan' })}
              >
                Delete plan
              </button>
            </div>
          </div>

          {workouts.length > 0 && (
            <div className="my-plan__list-toolbar">
              <p className="my-plan__count">
                {workouts.length}{' '}
                {workouts.length === 1 ? 'exercise' : 'exercises'} in your plan
              </p>
              <button
                className="my-plan__clear-button"
                type="button"
                onClick={() => setConfirmation({ type: 'clear' })}
              >
                Clear exercises
              </button>
            </div>
          )}

          {workouts.length === 0 ? (
            <div className="my-plan__empty">
              <h2>Your exercise list is empty</h2>
              <p>
                Explore the workout catalog and add exercises to this training
                plan.
              </p>
              <Link to="/workouts" className="my-plan__browse-button">
                Browse workouts
              </Link>
            </div>
          ) : (
            <>
              <div className="my-plan__list">
                {workouts.map((workout) => {
                  const translation =
                    workout.translations.find((item) => item.language === 2) ??
                    workout.translations[0];
                  const image =
                    workout.images[0]?.thumbnails?.medium ||
                    workout.images[0]?.image ||
                    FALLBACK_WORKOUT_IMAGE;
                  const workoutName =
                    translation?.name || `Exercise #${workout.id}`;
                  const isCompleted = completedWorkoutIds.includes(workout.id);

                  return (
                    <article className="my-plan__item" key={workout.id}>
                      <Link
                        to={`/workouts/${workout.id}`}
                        className="my-plan__item-link"
                      >
                        <img
                          className="my-plan__image"
                          src={image}
                          alt={workoutName}
                          loading="lazy"
                        />
                        <div className="my-plan__item-info">
                          <h2>{workoutName}</h2>
                          <p>
                            {workout.muscles.length > 0
                              ? workout.muscles
                                  .map((muscle) => muscle.name)
                                  .join(', ')
                              : 'Muscles not specified'}
                          </p>
                        </div>
                      </Link>

                      <div className="my-plan__workout-actions">
                        {isCompleted ? (
                          <span className="my-plan__completed-label">
                            Completed
                          </span>
                        ) : (
                          <button
                            className="my-plan__complete-button"
                            type="button"
                            onClick={() =>
                              setActiveWorkoutId(
                                activeWorkoutId === workout.id
                                  ? null
                                  : workout.id,
                              )
                            }
                          >
                            Complete workout
                          </button>
                        )}
                        <button
                          className="my-plan__remove-button"
                          type="button"
                          onClick={() =>
                            setConfirmation({
                              type: 'workout',
                              workoutId: workout.id,
                              workoutName,
                            })
                          }
                          aria-label={`Remove ${workoutName} from plan`}
                        >
                          Remove
                        </button>
                      </div>

                      {activeWorkoutId === workout.id && (
                        <div className="my-plan__completion-form">
                          <WorkoutCompletionForm
                            onComplete={(data) =>
                              handleWorkoutComplete(workout.id, workoutName, data)
                            }
                            onCancel={() => setActiveWorkoutId(null)}
                          />
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </>
      ) : (
        <div className="my-plan__empty">
          <h2>No workout plans yet</h2>
          <p>Create your first plan to start organizing exercises.</p>
          <button
            className="my-plan__save-button"
            type="button"
            onClick={startCreate}
          >
            Create your first plan
          </button>
        </div>
      )}
    </section>
  );
}

export default MyPlanPage;
