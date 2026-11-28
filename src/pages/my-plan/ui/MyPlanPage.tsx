import { Link } from 'react-router-dom';
import { usePlanStore } from '../../../entities/plan/model/planStore';
import './MyPlanPage.scss';

const FALLBACK_WORKOUT_IMAGE =
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80';

function MyPlanPage() {
  const workouts = usePlanStore((state) => state.workouts);
  const removeWorkout = usePlanStore((state) => state.removeWorkout);
  const clearPlan = usePlanStore((state) => state.clearPlan);

  return (
    <section className="my-plan">
      <div className="my-plan__header">
        <div>
          <h1 className="my-plan__title">My Workout Plan</h1>
          <p className="my-plan__subtitle">
            Manage the exercises you want to include in your training.
          </p>
        </div>

        {workouts.length > 0 && (
          <button
            className="my-plan__clear-button"
            type="button"
            onClick={clearPlan}
          >
            Clear plan
          </button>
        )}
      </div>

      {workouts.length === 0 ? (
        <div className="my-plan__empty">
          <h2>Your plan is empty</h2>
          <p>
            Explore the workout catalog and add exercises to create your
            personal plan.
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

              return (
                <article className="my-plan__item" key={workout.id}>
                  <Link
                    to={`/workouts/${workout.id}`}
                    className="my-plan__item-link"
                  >
                    <img
                      className="my-plan__image"
                      src={image}
                      alt={translation?.name || 'Workout'}
                      loading="lazy"
                    />

                    <div className="my-plan__item-info">
                      <h2>
                        {translation?.name || `Exercise #${workout.id}`}
                      </h2>
                      <p>
                        {workout.muscles.length > 0
                          ? workout.muscles
                              .map((muscle) => muscle.name)
                              .join(', ')
                          : 'Muscles not specified'}
                      </p>
                    </div>
                  </Link>

                  <button
                    className="my-plan__remove-button"
                    type="button"
                    onClick={() => removeWorkout(workout.id)}
                    aria-label={`Remove ${translation?.name || 'exercise'} from plan`}
                  >
                    Remove
                  </button>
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
