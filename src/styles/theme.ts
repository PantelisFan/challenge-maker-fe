import { createTheme } from '@mui/material/styles';

/**
 * Color palette configuration
 * Requirements: 20.1, 20.2
 * 
 * Status color mapping:
 * - Green (success): Completed, successful operations
 * - Yellow (warning): Pending, in-progress states
 * - Red (error): Failed, cancelled, error states
 * - Blue (info): Information, open states
 */
const palette = {
  primary: {
    main: '#1976d2',
    light: '#42a5f5',
    dark: '#1565c0',
    contrastText: '#ffffff',
  },
  secondary: {
    main: '#9c27b0',
    light: '#ba68c8',
    dark: '#7b1fa2',
    contrastText: '#ffffff',
  },
  success: {
    main: '#4caf50', // Green for success/completed
    light: '#81c784',
    dark: '#388e3c',
    contrastText: '#ffffff',
  },
  error: {
    main: '#f44336', // Red for error/cancelled
    light: '#e57373',
    dark: '#d32f2f',
    contrastText: '#ffffff',
  },
  warning: {
    main: '#ff9800', // Yellow/Orange for pending/warning
    light: '#ffb74d',
    dark: '#f57c00',
    contrastText: 'rgba(0, 0, 0, 0.87)',
  },
  info: {
    main: '#2196f3', // Blue for info/open
    light: '#64b5f6',
    dark: '#1976d2',
    contrastText: '#ffffff',
  },
  background: {
    default: '#f5f5f5',
    paper: '#ffffff',
  },
  text: {
    primary: 'rgba(0, 0, 0, 0.87)',
    secondary: 'rgba(0, 0, 0, 0.6)',
    disabled: 'rgba(0, 0, 0, 0.38)',
  },
};

/**
 * Typography configuration
 * Requirements: 20.1
 * 
 * Consistent font family and sizing across the application
 */
const typography = {
  fontFamily: [
    '-apple-system',
    'BlinkMacSystemFont',
    '"Segoe UI"',
    'Roboto',
    '"Helvetica Neue"',
    'Arial',
    'sans-serif',
  ].join(','),
  h1: {
    fontSize: '2.5rem',
    fontWeight: 600,
    lineHeight: 1.2,
    letterSpacing: '-0.01562em',
  },
  h2: {
    fontSize: '2rem',
    fontWeight: 600,
    lineHeight: 1.3,
    letterSpacing: '-0.00833em',
  },
  h3: {
    fontSize: '1.75rem',
    fontWeight: 600,
    lineHeight: 1.4,
    letterSpacing: '0em',
  },
  h4: {
    fontSize: '1.5rem',
    fontWeight: 600,
    lineHeight: 1.4,
    letterSpacing: '0.00735em',
  },
  h5: {
    fontSize: '1.25rem',
    fontWeight: 600,
    lineHeight: 1.5,
    letterSpacing: '0em',
  },
  h6: {
    fontSize: '1rem',
    fontWeight: 600,
    lineHeight: 1.5,
    letterSpacing: '0.0075em',
  },
  body1: {
    fontSize: '1rem',
    lineHeight: 1.5,
    letterSpacing: '0.00938em',
  },
  body2: {
    fontSize: '0.875rem',
    lineHeight: 1.43,
    letterSpacing: '0.01071em',
  },
  button: {
    textTransform: 'none' as const,
    fontWeight: 500,
    letterSpacing: '0.02857em',
  },
  caption: {
    fontSize: '0.75rem',
    lineHeight: 1.66,
    letterSpacing: '0.03333em',
  },
  overline: {
    fontSize: '0.75rem',
    lineHeight: 2.66,
    letterSpacing: '0.08333em',
    textTransform: 'uppercase' as const,
  },
};

/**
 * Spacing configuration - 8px grid system
 * Requirements: 20.5
 * 
 * All spacing values are multiples of 8px for consistency
 * Usage: theme.spacing(1) = 8px, theme.spacing(2) = 16px, etc.
 */
const spacing = 8;

/**
 * Shape configuration - consistent border radius
 * Requirements: 20.3
 * 
 * Default border radius of 8px for cards and containers
 */
const shape = {
  borderRadius: 8,
};

/**
 * Create the MUI theme with all configurations
 * Requirements: 20.1, 20.2, 20.3, 20.4, 20.5
 */
export const theme = createTheme({
  palette,
  typography,
  spacing,
  shape,
  components: {
    // Button component styling
    // Requirements: 20.3, 20.4
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 16px',
          transition: 'all 200ms ease-in-out',
          '&:hover': {
            transform: 'translateY(-1px)',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)',
          },
        },
      },
    },
    // Card component styling
    // Requirements: 20.3, 20.4
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          transition: 'all 200ms ease-in-out',
        },
      },
    },
    // CardActionArea for clickable cards
    // Requirements: 20.4
    MuiCardActionArea: {
      styleOverrides: {
        root: {
          transition: 'all 200ms ease-in-out',
          '&:hover': {
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    // Chip component styling (used for status badges)
    // Requirements: 20.2, 20.3
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
        },
      },
    },
    // TextField component styling
    // Requirements: 20.3
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
          },
        },
      },
    },
    // Paper component styling
    // Requirements: 20.3
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
        rounded: {
          borderRadius: 8,
        },
      },
    },
    // Dialog component styling
    // Requirements: 20.3
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 8,
        },
      },
    },
    // IconButton hover effect
    // Requirements: 20.4
    MuiIconButton: {
      styleOverrides: {
        root: {
          transition: 'all 200ms ease-in-out',
          '&:hover': {
            transform: 'scale(1.1)',
          },
        },
      },
    },
    // ListItem hover effect
    // Requirements: 20.4
    MuiListItemButton: {
      styleOverrides: {
        root: {
          transition: 'all 200ms ease-in-out',
          borderRadius: 8,
        },
      },
    },
  },
});

export default theme;
