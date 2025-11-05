import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';
import { ProtectedRoute } from './protected-route';
import { ROUTES } from './route-paths';

// Lazy load page components for code splitting
const HomePage = lazy(() =>
  import('@/pages/home/home-page').then((module) => ({
    default: module.HomePage,
  }))
);

const LoginPage = lazy(() =>
  import('@/pages/auth/login-page').then((module) => ({
    default: module.LoginPage,
  }))
);

const RegisterPage = lazy(() =>
  import('@/pages/auth/register-page').then((module) => ({
    default: module.RegisterPage,
  }))
);

const TournamentListPage = lazy(() =>
  import('@/pages/tournament/tournament-list-page').then((module) => ({
    default: module.TournamentListPage,
  }))
);

const TournamentDetailPage = lazy(() =>
  import('@/pages/tournament/tournament-detail-page').then((module) => ({
    default: module.TournamentDetailPage,
  }))
);

const TournamentCreatePage = lazy(() =>
  import('@/pages/tournament/tournament-create-page').then((module) => ({
    default: module.TournamentCreatePage,
  }))
);

const TeamListPage = lazy(() =>
  import('@/pages/team/team-list-page').then((module) => ({
    default: module.TeamListPage,
  }))
);

const TeamDetailPage = lazy(() =>
  import('@/pages/team/team-detail-page').then((module) => ({
    default: module.TeamDetailPage,
  }))
);

const TeamCreatePage = lazy(() =>
  import('@/pages/team/team-create-page').then((module) => ({
    default: module.TeamCreatePage,
  }))
);

const DashboardPage = lazy(() =>
  import('@/pages/admin/dashboard-page').then((module) => ({
    default: module.DashboardPage,
  }))
);

const ProfilePage = lazy(() =>
  import('@/pages/profile/profile-page').then((module) => ({
    default: module.ProfilePage,
  }))
);

const AdminDashboardPage = lazy(() =>
  import('@/pages/admin/admin-dashboard-page').then((module) => ({
    default: module.AdminDashboardPage,
  }))
);

/**
 * Loading fallback component displayed while lazy-loaded components are loading
 */
function LoadingFallback() {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
      }}
    >
      <CircularProgress />
    </Box>
  );
}

/**
 * Route title configuration for page title updates
 */
const routeTitles: Record<string, string> = {
  [ROUTES.HOME]: 'Home',
  [ROUTES.LOGIN]: 'Login',
  [ROUTES.REGISTER]: 'Register',
  [ROUTES.DASHBOARD]: 'Dashboard',
  [ROUTES.TOURNAMENTS]: 'Tournaments',
  [ROUTES.TOURNAMENT_CREATE]: 'Create Tournament',
  [ROUTES.TEAMS]: 'Teams',
  [ROUTES.TEAM_CREATE]: 'Create Team',
  [ROUTES.PROFILE]: 'Profile',
  [ROUTES.ADMIN_DASHBOARD]: 'Admin Dashboard',
};

/**
 * Component to update page title based on current route
 */
function PageTitleUpdater() {
  const location = useLocation();

  useEffect(() => {
    // Find matching route title
    const matchedTitle = Object.entries(routeTitles).find(([path]) => {
      // Handle exact matches
      if (path === location.pathname) return true;
      
      // Handle dynamic routes (e.g., /tournaments/:id)
      const pathPattern = path.replace(/:[^/]+/g, '[^/]+');
      const regex = new RegExp(`^${pathPattern}$`);
      return regex.test(location.pathname);
    });

    const title = matchedTitle ? matchedTitle[1] : 'Challenge Maker';
    document.title = `${title} | Challenge Maker`;
  }, [location]);

  return null;
}

/**
 * Main application routes configuration
 */
export function AppRoutes() {
  return (
    <>
      <PageTitleUpdater />
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          {/* Public routes */}
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
          <Route path={ROUTES.REGISTER} element={<RegisterPage />} />

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            {/* Dashboard */}
            <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />

            {/* Tournament routes */}
            <Route path={ROUTES.TOURNAMENTS} element={<TournamentListPage />} />
            <Route
              path={ROUTES.TOURNAMENT_DETAIL}
              element={<TournamentDetailPage />}
            />
            <Route
              path={ROUTES.TOURNAMENT_CREATE}
              element={<TournamentCreatePage />}
            />

            {/* Team routes */}
            <Route path={ROUTES.TEAMS} element={<TeamListPage />} />
            <Route path={ROUTES.TEAM_DETAIL} element={<TeamDetailPage />} />
            <Route path={ROUTES.TEAM_CREATE} element={<TeamCreatePage />} />

            {/* User routes */}
            <Route path={ROUTES.PROFILE} element={<ProfilePage />} />

            {/* Admin routes */}
            <Route
              path={ROUTES.ADMIN_DASHBOARD}
              element={<AdminDashboardPage />}
            />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
