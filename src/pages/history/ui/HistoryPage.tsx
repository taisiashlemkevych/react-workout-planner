import { useState } from 'react';
import { Dumbbell, Trash2 } from 'lucide-react';
import { usePlanStore } from '../../../entities/plan/model/planStore';
import StatCard from '../../../shared/ui/StatCard/StatCard';
import EmptyState from '../../../shared/ui/EmptyState/EmptyState';
import { Toast } from '../../../shared/ui/toast/Toast';
import { formatCompletionDate } from '../../../shared/lib/formatCompletionDate';
import './HistoryPage.scss';

function HistoryPage() {
  const history = usePlanStore((state) => state.history);
  const removeHistoryEntry = usePlanStore((state) => state.removeHistoryEntry);
  const [toastMessage, setToastMessage] = useState('');
  const [workoutToDelete, setWorkoutToDelete] = useState<{
    id: string;
    name: string;
  } | null>(null);

  const handleConfirmDelete = () => {
    if (!workoutToDelete) return;

    removeHistoryEntry(workoutToDelete.id);
    setToastMessage(`"${workoutToDelete.name}" has been removed from workout history.`);
    setWorkoutToDelete(null);
  };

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
        {toastMessage && (
          <Toast message={toastMessage} onClose={() => setToastMessage('')} />
        )}

        {workoutToDelete && (
          <div
            className="history__modal-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setWorkoutToDelete(null);
              }
            }}
          >
            <div
              className="history__modal"
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="history-confirmation-title"
              aria-describedby="history-confirmation-description"
            >
              <h2 className="history__modal-title" id="history-confirmation-title">
                Delete workout record?
              </h2>
              <p className="history__modal-message" id="history-confirmation-description">
                Are you sure you want to delete "{workoutToDelete.name}" from your workout history? This action cannot be undone.
              </p>
              <div className="history__modal-actions">
                <button
                  className="history__cancel-button"
                  type="button"
                  onClick={() => setWorkoutToDelete(null)}
                >
                  Cancel
                </button>
                <button
                  className="history__confirm-delete-button"
                  type="button"
                  onClick={handleConfirmDelete}
                >
                  Yes, delete
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="history__header">
          <h1 className="history__title">Workout History</h1>
          <p className="history__subtitle">
            Track your completed workouts and review your progress.
          </p>
        </div>

        <EmptyState
          icon={<Dumbbell size={23} strokeWidth={1.8} />}
          title="No completed workouts yet"
          description="Your completed workouts will appear here. Start training and record your first workout!"
          actionLabel="Explore workouts"
          actionTo="/workouts"
          className="history__empty"
          iconClassName="history__empty-icon"
          actionClassName="history__browse-button"
        />
      </section>
    );
  }

  return (
    <section className="history">
      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage('')} />
      )}

      {workoutToDelete && (
        <div
          className="history__modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setWorkoutToDelete(null);
            }
          }}
        >
          <div
            className="history__modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="history-confirmation-title"
            aria-describedby="history-confirmation-description"
          >
            <h2 className="history__modal-title" id="history-confirmation-title">
              Delete workout record?
            </h2>
            <p className="history__modal-message" id="history-confirmation-description">
              Are you sure you want to delete "{workoutToDelete.name}" from your workout history? This action cannot be undone.
            </p>
            <div className="history__modal-actions">
              <button
                className="history__cancel-button"
                type="button"
                onClick={() => setWorkoutToDelete(null)}
              >
                Cancel
              </button>
              <button
                className="history__confirm-delete-button"
                type="button"
                onClick={handleConfirmDelete}
              >
                Yes, delete
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="history__header">
        <div>
          <h1 className="history__title">Workout History</h1>
          <p className="history__subtitle">
            Track your completed workouts and review your progress.
          </p>
        </div>
      </div>

      <div className="history__stats">
        <StatCard
          label="Completed workouts"
          value={totalWorkouts}
          className="history__stat-card"
          labelClassName="history__stat-label"
          valueClassName="history__stat-value"
        />

        <StatCard
          label="Total training time"
          value={
            <>
              {totalDuration}
              <span> min</span>
            </>
          }
          className="history__stat-card"
          labelClassName="history__stat-label"
          valueClassName="history__stat-value"
        />

        <StatCard
          label="Total sets"
          value={totalSets}
          className="history__stat-card"
          labelClassName="history__stat-label"
          valueClassName="history__stat-value"
        />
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

              <div className="history__item-actions">
                <span className="history__completed-badge">Completed</span>
                <button
                  type="button"
                  className="history__delete-button"
                  onClick={() => setWorkoutToDelete({ id: workout.id, name: workout.workoutName })}
                  aria-label={`Delete ${workout.workoutName} from history`}
                  title="Delete workout from history"
                >
                  <Trash2 size={17} strokeWidth={1.8} />
                </button>
              </div>
            </div>

            <div className="history__details">
              <div className="history__detail">
                <span className="history__detail-label">Duration</span>
                <strong>{workout.durationMinutes} min</strong>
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
