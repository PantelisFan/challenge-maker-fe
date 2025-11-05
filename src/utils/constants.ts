// Application constants

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';
export const FACEBOOK_APP_ID = import.meta.env.VITE_FACEBOOK_APP_ID || '';
export const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:3000';

// Pagination
export const DEFAULT_PAGE_SIZE = 20;
export const ITEMS_PER_PAGE_OPTIONS = [10, 20, 50, 100];

// Debounce delays
export const SEARCH_DEBOUNCE_MS = 300;

// Notification durations
export const SUCCESS_NOTIFICATION_DURATION = 3000;
export const ERROR_NOTIFICATION_DURATION = 5000;

// Performance targets
export const LOADING_INDICATOR_DELAY = 200;
export const STATE_UPDATE_TIMEOUT = 100;
export const STATISTICS_REFRESH_TIMEOUT = 2000;

// Cache times (React Query)
export const STALE_TIME = 5 * 60 * 1000; // 5 minutes
export const CACHE_TIME = 10 * 60 * 1000; // 10 minutes

// Responsive breakpoints (matching MUI)
export const BREAKPOINTS = {
  xs: 0,
  sm: 600,
  md: 900,
  lg: 1200,
  xl: 1536,
};

// Touch target size (accessibility)
export const MIN_TOUCH_TARGET_SIZE = 44;

// Color contrast ratio (accessibility)
export const MIN_CONTRAST_RATIO = 4.5;

// Theme constants (Requirements: 20.3, 20.4, 20.5)
export const BORDER_RADIUS = 8; // 8px border radius
export const SPACING_UNIT = 8; // 8px grid system
export const TRANSITION_DURATION = 200; // 200ms transitions
