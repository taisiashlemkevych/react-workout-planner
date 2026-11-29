import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { useWorkoutById } from '../../../entities/workout/model/queries';
import { usePlanStore } from '../../../entities/plan/model/planStore';
import type { Exercise } from '../../../entities/workout/model/types';
import './WorkoutDetailsPage.scss';

const FALLBACK_WORKOUT_IMAGE =
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80';

interface AddWorkoutVariables {
  planId: string;
  workout: Exercise;
}

function WorkoutDetailsPage() {
  const { id } = useParams();
  const workoutId = Number(id);
  const isValidId = Number.isInteger(workoutId) && workoutId > 0;

  const plans = usePlanStore((state) => state.plans);
  const addWorkout = usePlanStore((state) => state.addWorkout);
  const [selectedPlanId, setSelectedPlanId] = useState('');
  const [message, setMessage] = useState('');

  const addWorkoutMutation = useMutation({
    mutationFn: async ({ planId, workout }: AddWorkoutVariables) => {
      addWorkout(planId, workout);
      return planId;
    },
    onSuccess: (planId) => {
      const selectedPlan = plans.find((plan) => plan.id === planId);
      setMessage(`Added to ${selectedPlan?.name}.`);
    },
    onError: () => {
      setMessage('Could not add workout. Please try again.');
    },
  });

  const {
    data: workout,
    isLoading,
    isError,
    error,
    refetch,
  } = useWorkoutById(workoutId);

  if (!isValidId) {
    return (
      <section className="workout-details">
        <h1>Invalid workout ID</h1>
        <p>Please check the workout URL.</p>
        <Link to="/workouts" className="workout-details__back">
          Back to workouts
        </Link>
      </section>
    );
  }

  if (isLoading) {
    return (
      <section className="workout-details">
        <p>Loading workout...</p>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="workout-details">
        <h1>Something went wrong</h1>
        <p>{error.message}</p>
        <button type="button" onClick={() => refetch()}>
          Try again
        </button>
        <Link to="/workouts" className="workout-details__back">
          Back to workouts
        </Link>
      </section>
    );
  }

  if (!workout) {
    return (
      <section className="workout-details">
        <h1>Workout not found</h1>
        <Link to="/workouts" className="workout-details__back">
          Back to workouts
        </Link>
      </section>
    );
  }

  const translation =
    workout.translations.find((item) => item.language === 2) ??
    workout.translations[0];

  const image =
    workout.images[0]?.thumbnails?.medium ||
    workout.images[0]?.image ||
    FALLBACK_WORKOUT_IMAGE;

  const selectedPlan = plans.find((plan) => plan.id === selectedPlanId);
  const alreadyAdded =
    selectedPlan?.workouts.some((item) => item.id === workout.id) ?? false;

  return (
    <section className="workout-details">
      <Link to="/workouts" className="workout-details__back">
        Back to workouts
      </Link>

      <div className="workout-details__content">
        {image ? (
          <img
            className="workout-details__image"
            src={image}
            alt={translation?.name || 'Workout'}
          />
        ) : (
          <div className="workout-details__image workout-details__image--empty">
            No image available
          </div>
        )}

        <div className="workout-details__info">
          <h1>{translation?.name || `Exercise #${workout.id}`}</h1>

          {plans.length === 0 ? (
            <div className="workout-details__plan-picker">
              <p>Create a workout plan before adding exercises.</p>
              <Link to="/my-plan" className="workout-details__plan-button">
                Create a plan
              </Link>
            </div>
          ) : (
            <div className="workout-details__plan-picker">
              <label htmlFor="workout-plan-select">Add exercise to:</label>
              <select
                id="workout-plan-select"
                value={selectedPlanId}
                onChange={(event) => {
                  setSelectedPlanId(event.target.value);
                  setMessage('');
                }}
              >
                <option value="">Select a workout plan</option>
                {plans.map((plan) => (
                  <option key={plan.id} value={plan.id}>
                    {plan.name}
                  </option>
                ))}
              </select>

              <button
                className="workout-details__plan-button"
                type="button"
                disabled={
                  !selectedPlanId ||
                  alreadyAdded ||
                  addWorkoutMutation.isPending
                }
                onClick={() => {
                  if (!selectedPlanId) return;

                  setMessage('');
                  addWorkoutMutation.mutate({
                    planId: selectedPlanId,
                    workout,
                  });
                }}
              >
                {addWorkoutMutation.isPending
                  ? 'Adding...'
                  : alreadyAdded
                    ? 'Already in this plan'
                    : 'Add to selected plan'}
              </button>

              {message && (
                <p
                  className="workout-details__plan-message"
                  role="status"
                >
                  {message}
                </p>
              )}
            </div>
          )}

          <div
            className="workout-details__description"
            dangerouslySetInnerHTML={{
              __html: translation?.description || 'No description available.',
            }}
          />

          <h2>Primary muscles</h2>
          <p>
            {workout.muscles.length > 0
              ? workout.muscles.map((muscle) => muscle.name).join(', ')
              : 'Not specified'}
          </p>

          <h2>Secondary muscles</h2>
          <p>
            {workout.muscles_secondary.length > 0
              ? workout.muscles_secondary.map((muscle) => muscle.name).join(', ')
              : 'Not specified'}
          </p>

          <h2>Equipment</h2>
          <p>
            {workout.equipment.length > 0
              ? workout.equipment.map((item) => item.name).join(', ')
              : 'No equipment required'}
          </p>

          <h2>Category</h2>
          <p>{workout.category?.name || 'Not specified'}</p>
        </div>
      </div>
    </section>
  );
}

export default WorkoutDetailsPage;
