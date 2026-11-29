import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  usePlanStore,
  type WorkoutPlan,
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
  const workouts = usePlanStore((state) => state.workouts);
  const planDetails = usePlanStore((state) => state.planDetails);
  const removeWorkout = usePlanStore((state) => state.removeWorkout);
  const clearPlan = usePlanStore((state) => state.clearPlan);
  const savePlan = usePlanStore((state) => state.savePlan);
  const deletePlan = usePlanStore((state) => state.deletePlan);

  const completedWorkoutIds = usePlanStore(
    (state) => state.completedWorkoutIds,
  );

  const recordWorkoutCompletion = usePlanStore(
    (state) => state.recordWorkoutCompletion,
  );

  const [activeWorkoutId, setActiveWorkoutId] = useState<number | null>(null);
  const [confirmation, setConfirmation] = useState<Confirmation>(null);
  const [toastMessage, setToastMessage] = useState('');

  const [isEditing, setIsEditing] = useState(!planDetails);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PlanFormValues>({
    resolver: zodResolver(planSchema),
    defaultValues: {
      name: planDetails?.name ?? '',
      goal: planDetails?.goal ?? '',
      daysPerWeek: planDetails?.daysPerWeek ?? 3,
    },
  });

  useEffect(() => {
    if (!toastMessage) return;

    const timeoutId = window.setTimeout(() => {
      setToastMessage('');
    }, 3000);

    return () => window.clearTimeout(timeoutId);
  }, [toastMessage]);

  const onSubmit = (data: PlanFormValues) => {
    const plan: WorkoutPlan = {
      name: data.name.trim(),
      goal: data.goal.trim(),
      daysPerWeek: data.daysPerWeek,
    };

    savePlan(plan);
    setIsEditing(false);
    setToastMessage('Your workout plan has been saved successfully.');
  };

  const handleEdit = () => {
    reset({
      name: planDetails?.name ?? '',
      goal: planDetails?.goal ?? '',
      daysPerWeek: planDetails?.daysPerWeek ?? 3,
    });

    setIsEditing(true);
  };

  const handleCancel = () => {
    reset({
      name: planDetails?.name ?? '',
      goal: planDetails?.goal ?? '',
      daysPerWeek: planDetails?.daysPerWeek ?? 3,
    });

    setIsEditing(false);
  };

  const handleConfirmDelete = () => {
    if (!confirmation) return;

    if (confirmation.type === 'workout') {
      removeWorkout(confirmation.workoutId);
      setToastMessage('Exercise has been removed from your plan.');
    }

    if (confirmation.type === 'clear') {
      clearPlan();
      setToastMessage('All exercises have been removed from your plan.');
    }

    if (confirmation.type === 'plan') {
      deletePlan();

      reset({
        name: '',
        goal: '',
        daysPerWeek: 3,
      });

      setIsEditing(true);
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
    recordWorkoutCompletion({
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
      ? 'Are you sure you want to delete this plan and all its exercises? This action cannot be undone.'
      : confirmation?.type === 'clear'
        ? 'Are you sure you want to remove all exercises from your plan?'
        : confirmation?.type === 'workout'
          ? `Are you sure you want to remove "${confirmation.workoutName}" from your plan?`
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
            <h2
              className="my-plan__modal-title"
              id="my-plan-confirmation-title"
            >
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
          <h1 className="my-plan__title">My Workout Plan</h1>
          <p className="my-plan__subtitle">
            Manage your personal training plan and selected exercises.
          </p>
        </div>

        {workouts.length > 0 && (
          <button
            className="my-plan__clear-button"
            type="button"
            onClick={() => setConfirmation({ type: 'clear' })}
          >
            Clear exercises
          </button>
        )}
      </div>

      {isEditing ? (
        <form
          className="my-plan__form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <h2 className="my-plan__form-title">
            {planDetails ? 'Edit your plan' : 'Create your workout plan'}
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

            {planDetails && (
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
      ) : (
        planDetails && (
          <div className="my-plan__details">
            <div>
              <p className="my-plan__details-label">Your training plan</p>
              <h2>{planDetails.name}</h2>
              <p className="my-plan__goal">{planDetails.goal}</p>
              <p className="my-plan__schedule">
                {planDetails.daysPerWeek}{' '}
                {planDetails.daysPerWeek === 1
                  ? 'training day'
                  : 'training days'}{' '}
                per week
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
        )
      )}

      {workouts.length === 0 ? (
        <div className="my-plan__empty">
          <h2>Your exercise list is empty</h2>
          <p>
            Explore the workout catalog and add exercises to your personal
            training plan.
          </p>
          <Link to="/workouts" className="my-plan__browse-button">
            Browse workouts
          </Link>
        </div>
      ) : (
        <>
          <p className="my-plan__count">
            {workouts.length}{' '}
            {workouts.length === 1 ? 'exercise' : 'exercises'} in your plan
          </p>

          <div className="my-plan__list">
            {workouts.map((workout) => {
              const translation =
                workout.translations.find(
                  (item) => item.language === 2,
                ) ?? workout.translations[0];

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
                          handleWorkoutComplete(
                            workout.id,
                            workoutName,
                            data,
                          )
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
    </section>
  );
}

export default MyPlanPage;
