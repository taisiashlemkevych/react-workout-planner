import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AppLayout from '../../widgets/app-layout/ui/AppLayout';

const DashboardPage = lazy(
  () => import('../../pages/dashboard/ui/DashboardPage'),
);

const WorkoutsPage = lazy(
  () => import('../../pages/workouts/ui/WorkoutsPage'),
);

const MyPlanPage = lazy(
  () => import('../../pages/my-plan/ui/MyPlanPage'),
);

const HistoryPage = lazy(
  () => import('../../pages/history/ui/HistoryPage'),
);

const WorkoutDetailsPage = lazy(
  () => import('../../pages/workout-details/ui/WorkoutDetailsPage'),
);

function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="page-loading">Loading page...</div>}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/workouts" element={<WorkoutsPage />} />
            <Route path="/my-plan" element={<MyPlanPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/workouts/:id" element={<WorkoutDetailsPage />} />
          </Route>

          <Route
            path="*"
            element={
              <main className="not-found">
                <h1>404</h1>
                <p>Page not found</p>
                <button
                  type="button"
                  onClick={() => window.history.back()}
                >
                  Go back
                </button>
              </main>
            }
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default AppRouter;
