/**
 * Route path constants for the application
 * Centralized location for all route paths to ensure consistency
 */

export const ROUTES = {
  // Public routes
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',

  // Tournament routes
  TOURNAMENTS: '/tournaments',
  TOURNAMENT_DETAIL: '/tournaments/:id',
  TOURNAMENT_CREATE: '/tournaments/create',

  // Team routes
  TEAMS: '/teams',
  TEAM_DETAIL: '/teams/:id',
  TEAM_CREATE: '/teams/create',

  // Match routes
  MATCH_DETAIL: '/matches/:id',

  // User routes
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  PROFILE_EDIT: '/profile/edit',

  // Admin routes
  ADMIN_DASHBOARD: '/admin',
  ADMIN_USERS: '/admin/users',
  ADMIN_TOURNAMENTS: '/admin/tournaments',
} as const;

/**
 * Helper function to generate dynamic route paths
 */
export const generatePath = {
  tournamentDetail: (id: string) => `/tournaments/${id}`,
  teamDetail: (id: string) => `/teams/${id}`,
  matchDetail: (id: string) => `/matches/${id}`,
};
