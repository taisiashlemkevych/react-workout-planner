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
import StatCard from '../../../shared/ui/StatCard/StatCard';
import EmptyState from '../../../shared/ui/EmptyState/EmptyState';
import { formatCompletionDate } from '../../../shared/lib/formatCompletionDate';

import './DashboardPage.scss';

function DashboardPage() {
  const plans = usePlanStore((state) => state.plans);
  const history = usePlanStore((state) => state.history);

  const totalWorkouts = plans.reduce(
    (total, plan) => total + plan.workouts.length,
    0,
  );
  const completedWorkoutIds = plans.reduce(
    (total, plan) => total + plan.completedWorkoutIds.length,
    0,
  );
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
          <span className="dashboard__eyebrow">YOUR FITNESS OVERVIEW</span>
          <h1 className="dashboard__title">Welcome to Workout Planner</h1>
          <p className="dashboard__subtitle">
            Plan your workouts, track your progress and build healthy habits.
          </p>
        </div>
      </header>

      <div className="dashboard__stats">
        <StatCard
          icon={<Dumbbell size={21} strokeWidth={1.8} />}
          label="Exercises in plans"
          value={totalWorkouts}
          description="Exercises across all plans"
          className="dashboard__stat-card"
          iconClassName="dashboard__stat-icon"
          labelClassName="dashboard__stat-label"
          valueClassName="dashboard__stat-value"
          descriptionClassName="dashboard__stat-description"
        />

        <StatCard
          icon={<CheckCircle2 size={21} strokeWidth={1.8} />}
          label="Completed workouts"
          value={completedWorkoutIds}
          description="Exercises marked as completed"
          className="dashboard__stat-card"
          iconClassName="dashboard__stat-icon"
          labelClassName="dashboard__stat-label"
          valueClassName="dashboard__stat-value"
          descriptionClassName="dashboard__stat-description"
        />

        <StatCard
          icon={<Clock3 size={21} strokeWidth={1.8} />}
          label="Training time"
          value={
            <>
              {totalDuration}
              <span className="dashboard__stat-unit"> min</span>
            </>
          }
          description="Total time spent training"
          className="dashboard__stat-card"
          iconClassName="dashboard__stat-icon"
          labelClassName="dashboard__stat-label"
          valueClassName="dashboard__stat-value"
          descriptionClassName="dashboard__stat-description"
        />
      </div>

      <section className="dashboard__plans">
        <div className="dashboard__section-header">
          <div>
            <h2 className="dashboard__section-title">My workout plans</h2>
            <p className="dashboard__section-description">
              Your saved training programs
            </p>
          </div>
          <Link to="/my-plan" className="dashboard__text-link">
            Manage plans
          </Link>
        </div>

        {plans.length === 0 ? (
          <EmptyState
            icon={<Dumbbell size={23} strokeWidth={1.8} />}
            title="No plans yet"
            description="Create your first workout plan to organize exercises."
            actionLabel="Create a plan"
            actionTo="/my-plan"
            className="dashboard__empty"
            iconClassName="dashboard__empty-icon"
            actionClassName="dashboard__button"
          />
        ) : (
          <div className="dashboard__plans-list">
            {plans.map((plan) => (
              <Link
                to="/my-plan"
                className="dashboard__plan-card"
                key={plan.id}
              >
                <strong>{plan.name}</strong>
                <span>{plan.goal}</span>
                <small>
                  {plan.workouts.length}{' '}
                  {plan.workouts.length === 1 ? 'exercise' : 'exercises'} ·{' '}
                  {plan.daysPerWeek} days/week
                </small>
              </Link>
            ))}
          </div>
        )}
      </section>

      <div className="dashboard__content">
        <section className="dashboard__recent">
          <div className="dashboard__section-header">
            <div>
              <h2 className="dashboard__section-title">Recent activity</h2>
              <p className="dashboard__section-description">
                Your latest completed workouts
              </p>
            </div>
            <Link to="/history" className="dashboard__text-link">
              View history
            </Link>
          </div>

          {recentWorkouts.length === 0 ? (
            <EmptyState
              icon={<Dumbbell size={23} strokeWidth={1.8} />}
              title="No activity yet"
              description="Complete your first workout to see your progress here."
              actionLabel="Explore workouts"
              actionTo="/workouts"
              className="dashboard__empty"
              iconClassName="dashboard__empty-icon"
              actionClassName="dashboard__button"
            />
          ) : (
            <div className="dashboard__activity-list">
              {recentWorkouts.map((workout) => (
                <article className="dashboard__activity-item" key={workout.id}>
                  <div className="dashboard__activity-icon" aria-hidden="true">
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
          <h2 className="dashboard__section-title">Quick actions</h2>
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
              <strong>My workout plans</strong>
              <small>Manage your training programs</small>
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
