import { useEffect } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { useThemeStore } from '../../../shared/model/themeStore';
import './AppLayout.scss';

function AppLayout() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div className="app-layout">
      <header className="app-header">
        <NavLink to="/" className="app-header__logo">
          Workout Planner
        </NavLink>

        <nav className="app-header__nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `app-header__link ${isActive ? 'app-header__link--active' : ''}`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/workouts"
            className={({ isActive }) =>
              `app-header__link ${isActive ? 'app-header__link--active' : ''}`
            }
          >
            Workouts
          </NavLink>

          <NavLink
            to="/my-plan"
            className={({ isActive }) =>
              `app-header__link ${isActive ? 'app-header__link--active' : ''}`
            }
          >
            My Plan
          </NavLink>

          <NavLink
            to="/history"
            className={({ isActive }) =>
              `app-header__link ${isActive ? 'app-header__link--active' : ''}`
            }
          >
            History
          </NavLink>

          <button
            type="button"
            className="app-header__theme-toggle"
            onClick={toggleTheme}
            aria-label={
              theme === 'light'
                ? 'Switch to dark theme'
                : 'Switch to light theme'
            }
            title={
              theme === 'light'
                ? 'Switch to dark theme'
                : 'Switch to light theme'
            }
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </nav>
      </header>

      <main className="app-layout__content">
        <Outlet />
      </main>

      <footer className="app-footer">
        <p>Workout Planner © 2026</p>
      </footer>
    </div>
  );
}

export default AppLayout;
