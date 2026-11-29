import { Link } from 'react-router-dom';
import {
  Dumbbell,
  CheckCircle2,
  Clock3,
  Plus,
  ListChecks,
  History,
  ArrowRight,
} from 'lucide-react';

import { usePlanStore } from '../../../entities/plan/model/planStore';
import './DashboardPage.scss';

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

function DashboardPage() {
  const workouts = usePlanStore((state) => state.workouts);
  const completedWorkoutIds = usePlanStore(
    (state) => state.completedWorkoutIds,
  );
  const history = usePlanStore((state) => state.history);

  const totalDuration = history.reduce(
    (total, workout) => total + workout.durationMinutes,
    0,
  );

  const recentWorkouts = [...history]
    .sort(
      (a, b) =>
        new Date(b.completedAt).getTime() -
        new Date(a.completedAt).getTime(),
    )
    .slice(0, 5);

  return (
    <section className="dashboard">
      <header className="dashboard__header">
        <div>
          <span className="dashboard__eyebrow">
            YOUR FITNESS OVERVIEW
          </span>

          <h1 className="dashboard__title">
            Welcome to Workout Planner
          </h1>

          <p className="dashboard__subtitle">
            Plan your workouts, track your progress and build healthy habits.
          </p>
        </div>
      </header>

      <div className="dashboard__stats">
        <article className="dashboard__stat-card">
          <span className="dashboard__stat-icon" aria-hidden="true">
            <Dumbbell size={21} strokeWidth={1.8} />
          </span>

          <span className="dashboard__stat-label">
            Workouts in plan
          </span>

          <strong className="dashboard__stat-value">
            {workouts.length}
          </strong>

          <span className="dashboard__stat-description">
            Exercises added to your plan
          </span>
        </article>

        <article className="dashboard__stat-card">
          <span className="dashboard__stat-icon" aria-hidden="true">
            <CheckCircle2 size={21} strokeWidth={1.8} />
          </span>

          <span className="dashboard__stat-label">
            Completed workouts
          </span>

          <strong className="dashboard__stat-value">
            {completedWorkoutIds.length}
          </strong>

          <span className="dashboard__stat-description">
            Exercises marked as completed
          </span>
        </article>

        <article className="dashboard__stat-card">
          <span className="dashboard__stat-icon" aria-hidden="true">
            <Clock3 size={21} strokeWidth={1.8} />
          </span>

          <span className="dashboard__stat-label">
            Training time
          </span>

          <strong className="dashboard__stat-value">
            {totalDuration}
            <span className="dashboard__stat-unit"> min</span>
          </strong>

          <span className="dashboard__stat-description">
            Total time spent training
          </span>
        </article>
      </div>

      <div className="dashboard__content">
        <section className="dashboard__recent">
          <div className="dashboard__section-header">
            <div>
              <h2 className="dashboard__section-title">
                Recent activity
              </h2>

              <p className="dashboard__section-description">
                Your latest completed workouts
              </p>
            </div>

            <Link to="/history" className="dashboard__text-link">
              View history
            </Link>
          </div>

          {recentWorkouts.length === 0 ? (
            <div className="dashboard__empty">
              <span className="dashboard__empty-icon" aria-hidden="true">
                <Dumbbell size={23} strokeWidth={1.8} />
              </span>

              <h3>No activity yet</h3>

              <p>
                Complete your first workout to see your progress here.
              </p>

              <Link to="/workouts" className="dashboard__button">
                Explore workouts
              </Link>
            </div>
          ) : (
            <div className="dashboard__activity-list">
              {recentWorkouts.map((workout) => (
                <article
                  className="dashboard__activity-item"
                  key={workout.id}
                >
                  <div
                    className="dashboard__activity-icon"
                    aria-hidden="true"
                  >
                    <CheckCircle2 size={19} strokeWidth={1.8} />
                  </div>

                  <div className="dashboard__activity-info">
                    <h3 className="dashboard__activity-name">
                      {workout.workoutName}
                    </h3>

                    <time
                      className="dashboard__activity-date"
                      dateTime={workout.completedAt}
                    >
                      {formatCompletionDate(workout.completedAt)}
                    </time>
                  </div>

                  <div className="dashboard__activity-duration">
                    {workout.durationMinutes} min
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <aside className="dashboard__quick-actions">
          <h2 className="dashboard__section-title">
            Quick actions
          </h2>

          <p className="dashboard__section-description">
            Continue working on your fitness goals
          </p>

          <Link to="/workouts" className="dashboard__action-card">
            <span className="dashboard__action-icon" aria-hidden="true">
              <Plus size={21} strokeWidth={1.8} />
            </span>

            <span>
              <strong>Explore workouts</strong>
              <small>Find exercises for your training</small>
            </span>

            <span className="dashboard__action-arrow" aria-hidden="true">
              <ArrowRight size={18} strokeWidth={1.8} />
            </span>
          </Link>

          <Link to="/my-plan" className="dashboard__action-card">
            <span className="dashboard__action-icon" aria-hidden="true">
              <ListChecks size={21} strokeWidth={1.8} />
            </span>

            <span>
              <strong>My workout plan</strong>
              <small>Manage your selected exercises</small>
            </span>

            <span className="dashboard__action-arrow" aria-hidden="true">
              <ArrowRight size={18} strokeWidth={1.8} />
            </span>
          </Link>

          <Link to="/history" className="dashboard__action-card">
            <span className="dashboard__action-icon" aria-hidden="true">
              <History size={21} strokeWidth={1.8} />
            </span>

            <span>
              <strong>Workout history</strong>
              <small>Review your completed workouts</small>
            </span>

            <span className="dashboard__action-arrow" aria-hidden="true">
              <ArrowRight size={18} strokeWidth={1.8} />
            </span>
          </Link>
        </aside>
      </div>
    </section>
  );
}

export default DashboardPage;
