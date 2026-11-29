import { Link } from 'react-router-dom';
import { usePlanStore } from '../../../entities/plan/model/planStore';
import './HistoryPage.scss';

function formatCompletionDate(date: string): string {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Unknown date';
  }

  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(parsedDate);
}

function HistoryPage() {
  const history = usePlanStore((state) => state.history);

  const sortedHistory = [...history].sort(
    (a, b) =>
      new Date(b.completedAt).getTime() -
      new Date(a.completedAt).getTime(),
  );

  const totalWorkouts = history.length;

  const totalDuration = history.reduce(
    (total, workout) => total + workout.durationMinutes,
    0,
  );

  const totalSets = history.reduce(
    (total, workout) => total + workout.sets,
    0,
  );

  if (history.length === 0) {
    return (
      <section className="history">
        <div className="history__header">
          <h1 className="history__title">Workout History</h1>
          <p className="history__subtitle">
            Track your completed workouts and review your progress.
          </p>
        </div>

        <div className="history__empty">
          <div className="history__empty-icon" aria-hidden="true">
            ↗
          </div>

          <h2>No completed workouts yet</h2>

          <p>
            Your completed workouts will appear here. Start training
            and record your first workout!
          </p>

          <Link to="/workouts" className="history__browse-button">
            Explore workouts
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="history">
      <div className="history__header">
        <div>
          <h1 className="history__title">Workout History</h1>
          <p className="history__subtitle">
            Track your completed workouts and review your progress.
          </p>
        </div>
      </div>

      <div className="history__stats">
        <article className="history__stat-card">
          <span className="history__stat-label">Completed workouts</span>
          <strong className="history__stat-value">
            {totalWorkouts}
          </strong>
        </article>

        <article className="history__stat-card">
          <span className="history__stat-label">Total training time</span>
          <strong className="history__stat-value">
            {totalDuration}
            <span> min</span>
          </strong>
        </article>

        <article className="history__stat-card">
          <span className="history__stat-label">Total sets</span>
          <strong className="history__stat-value">
            {totalSets}
          </strong>
        </article>
      </div>

      <div className="history__list-header">
        <h2 className="history__list-title">Completed workouts</h2>
        <span className="history__count">
          {totalWorkouts} {totalWorkouts === 1 ? 'workout' : 'workouts'}
        </span>
      </div>

      <div className="history__list">
        {sortedHistory.map((workout) => (
          <article className="history__item" key={workout.id}>
            <div className="history__item-header">
              <div>
                <h3 className="history__workout-name">
                  {workout.workoutName}
                </h3>

                <time
                  className="history__date"
                  dateTime={workout.completedAt}
                >
                  {formatCompletionDate(workout.completedAt)}
                </time>
              </div>

              <span className="history__completed-badge">
                Completed
              </span>
            </div>

            <div className="history__details">
              <div className="history__detail">
                <span className="history__detail-label">Duration</span>
                <strong>
                  {workout.durationMinutes} min
                </strong>
              </div>

              <div className="history__detail">
                <span className="history__detail-label">Sets</span>
                <strong>{workout.sets}</strong>
              </div>

              <div className="history__detail">
                <span className="history__detail-label">Repetitions</span>
                <strong>{workout.reps}</strong>
              </div>
            </div>

            {workout.notes && (
              <div className="history__notes">
                <span className="history__notes-label">Notes</span>
                <p>{workout.notes}</p>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default HistoryPage;
