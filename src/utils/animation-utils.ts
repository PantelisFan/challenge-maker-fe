/**
 * Animation and transition utilities
 * Requirements: 20.4
 */

/**
 * Standard transition duration (200ms)
 * Requirement: 20.4
 */
export const TRANSITION_DURATION = 200;

/**
 * Transition timing function
 */
export const TRANSITION_TIMING = 'ease-in-out';

/**
 * Standard transition string
 */
export const STANDARD_TRANSITION = `all ${TRANSITION_DURATION}ms ${TRANSITION_TIMING}`;

/**
 * Common hover effects for interactive elements
 * Requirement: 20.4
 */
export const hoverEffects = {
  /**
   * Lift effect - moves element up slightly
   */
  lift: {
    transition: STANDARD_TRANSITION,
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)',
    },
  },

  /**
   * Lift effect with more elevation
   */
  liftHigh: {
    transition: STANDARD_TRANSITION,
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)',
    },
  },

  /**
   * Scale effect - slightly enlarges element
   */
  scale: {
    transition: STANDARD_TRANSITION,
    '&:hover': {
      transform: 'scale(1.05)',
    },
  },

  /**
   * Scale effect for icons
   */
  scaleIcon: {
    transition: STANDARD_TRANSITION,
    '&:hover': {
      transform: 'scale(1.1)',
    },
  },

  /**
   * Brightness effect - brightens element
   */
  brighten: {
    transition: STANDARD_TRANSITION,
    '&:hover': {
      filter: 'brightness(1.1)',
    },
  },

  /**
   * Shadow effect - increases shadow depth
   */
  shadow: {
    transition: STANDARD_TRANSITION,
    '&:hover': {
      boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)',
    },
  },

  /**
   * Opacity effect - reduces opacity
   */
  fade: {
    transition: STANDARD_TRANSITION,
    '&:hover': {
      opacity: 0.8,
    },
  },

  /**
   * Combined lift and shadow effect (most common for cards)
   */
  card: {
    transition: STANDARD_TRANSITION,
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)',
    },
  },

  /**
   * Button hover effect
   */
  button: {
    transition: STANDARD_TRANSITION,
    '&:hover': {
      transform: 'translateY(-1px)',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)',
    },
  },
};

/**
 * Focus effects for accessibility
 */
export const focusEffects = {
  standard: {
    '&:focus-visible': {
      outline: '2px solid #1976d2',
      outlineOffset: '2px',
      borderRadius: '4px',
    },
  },
};

/**
 * Loading animation keyframes
 */
export const loadingAnimation = {
  '@keyframes pulse': {
    '0%, 100%': {
      opacity: 1,
    },
    '50%': {
      opacity: 0.5,
    },
  },
  animation: `pulse 1.5s ${TRANSITION_TIMING} infinite`,
};

/**
 * Fade in animation
 */
export const fadeIn = {
  '@keyframes fadeIn': {
    from: {
      opacity: 0,
    },
    to: {
      opacity: 1,
    },
  },
  animation: `fadeIn ${TRANSITION_DURATION}ms ${TRANSITION_TIMING}`,
};

/**
 * Slide in from top animation
 */
export const slideInFromTop = {
  '@keyframes slideInFromTop': {
    from: {
      transform: 'translateY(-20px)',
      opacity: 0,
    },
    to: {
      transform: 'translateY(0)',
      opacity: 1,
    },
  },
  animation: `slideInFromTop ${TRANSITION_DURATION}ms ${TRANSITION_TIMING}`,
};

/**
 * Slide in from bottom animation
 */
export const slideInFromBottom = {
  '@keyframes slideInFromBottom': {
    from: {
      transform: 'translateY(20px)',
      opacity: 0,
    },
    to: {
      transform: 'translateY(0)',
      opacity: 1,
    },
  },
  animation: `slideInFromBottom ${TRANSITION_DURATION}ms ${TRANSITION_TIMING}`,
};
