/**
 * Theme utility functions and constants
 * Requirements: 20.3, 20.5
 */

/**
 * Consistent border radius value (8px)
 * Requirement: 20.3
 */
export const BORDER_RADIUS = 8;

/**
 * Spacing unit (8px grid system)
 * Requirement: 20.5
 */
export const SPACING_UNIT = 8;

/**
 * Helper function to calculate spacing based on 8px grid
 * @param multiplier - Number of spacing units
 * @returns Spacing value in pixels
 */
export function spacing(multiplier: number): number {
  return SPACING_UNIT * multiplier;
}

/**
 * Elevation levels for consistent shadow usage
 * Requirement: 20.3
 * 
 * Based on Material Design elevation system
 */
export const ELEVATION = {
  none: 0,
  low: 1,
  medium: 2,
  high: 4,
  higher: 8,
  highest: 16,
} as const;

/**
 * Shadow definitions for consistent elevation
 * Requirement: 20.3
 */
export const SHADOWS = {
  none: 'none',
  low: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)',
  medium: '0 3px 6px rgba(0, 0, 0, 0.15), 0 2px 4px rgba(0, 0, 0, 0.12)',
  high: '0 10px 20px rgba(0, 0, 0, 0.15), 0 3px 6px rgba(0, 0, 0, 0.10)',
  higher: '0 15px 25px rgba(0, 0, 0, 0.15), 0 5px 10px rgba(0, 0, 0, 0.05)',
  highest: '0 20px 40px rgba(0, 0, 0, 0.2)',
} as const;

/**
 * Get shadow value by elevation level
 * @param level - Elevation level
 * @returns CSS box-shadow value
 */
export function getShadow(level: keyof typeof SHADOWS): string {
  return SHADOWS[level];
}

/**
 * Common card styles for consistent appearance
 * Requirement: 20.3
 */
export const cardStyles = {
  borderRadius: `${BORDER_RADIUS}px`,
  boxShadow: SHADOWS.low,
  transition: 'all 200ms ease-in-out',
  '&:hover': {
    boxShadow: SHADOWS.medium,
  },
};

/**
 * Common container styles
 * Requirement: 20.3, 20.5
 */
export const containerStyles = {
  borderRadius: `${BORDER_RADIUS}px`,
  padding: `${spacing(2)}px`,
};

/**
 * Common paper styles
 * Requirement: 20.3
 */
export const paperStyles = {
  borderRadius: `${BORDER_RADIUS}px`,
  boxShadow: SHADOWS.low,
};
