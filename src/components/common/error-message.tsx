/**
 * Error message component with actionable guidance
 */

import { Box, Typography, Button, Paper, Alert } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import RefreshIcon from '@mui/icons-material/Refresh';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import HomeIcon from '@mui/icons-material/Home';
import { useNavigate } from 'react-router-dom';
import { getErrorMessage } from '@/utils/error-messages';
import type { ApiError } from '@/types/api.types';

interface ErrorMessageProps {
  error: ApiError | Error | unknown;
  onRetry?: () => void;
  showContactSupport?: boolean;
  showGoHome?: boolean;
  compact?: boolean;
}

export function ErrorMessage({
  error,
  onRetry,
  showContactSupport = true,
  showGoHome = false,
  compact = false,
}: ErrorMessageProps) {
  const navigate = useNavigate();

  // Extract error details
  const getErrorDetails = () => {
    if (isApiError(error)) {
      const config = getErrorMessage(error.status, error.message);
      return {
        title: config.title,
        message: config.message,
        action: config.action,
        status: error.status,
      };
    } else if (error instanceof Error) {
      return {
        title: 'Error',
        message: error.message,
        action: 'Try again',
        status: 0,
      };
    } else if (typeof error === 'string') {
      return {
        title: 'Error',
        message: error,
        action: 'Try again',
        status: 0,
      };
    } else {
      return {
        title: 'Error',
        message: 'An unexpected error occurred.',
        action: 'Try again',
        status: 0,
      };
    }
  };

  const { title, message, action, status } = getErrorDetails();

  const handleContactSupport = () => {
    // In a real app, this would open a support form or email
    window.location.href = 'mailto:support@challengemaker.com?subject=Error Report';
  };

  const handleGoHome = () => {
    navigate('/');
  };

  // Compact version for inline errors
  if (compact) {
    return (
      <Alert
        severity="error"
        action={
          onRetry && (
            <Button color="inherit" size="small" onClick={onRetry}>
              {action}
            </Button>
          )
        }
      >
        {message}
      </Alert>
    );
  }

  // Full version for page-level errors
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="400px"
      p={3}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          maxWidth: 600,
          textAlign: 'center',
        }}
      >
        <ErrorOutlineIcon
          color="error"
          sx={{ fontSize: 64, mb: 2 }}
        />
        
        <Typography variant="h5" gutterBottom>
          {title}
        </Typography>
        
        <Typography variant="body1" color="text.secondary" paragraph>
          {message}
        </Typography>

        {status !== 0 && (
          <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 3 }}>
            Error Code: {status}
          </Typography>
        )}

        <Box display="flex" gap={2} justifyContent="center" flexWrap="wrap">
          {onRetry && (
            <Button
              variant="contained"
              color="primary"
              startIcon={<RefreshIcon />}
              onClick={onRetry}
            >
              {action}
            </Button>
          )}

          {showGoHome && (
            <Button
              variant="outlined"
              color="primary"
              startIcon={<HomeIcon />}
              onClick={handleGoHome}
            >
              Go Home
            </Button>
          )}

          {showContactSupport && (
            <Button
              variant="outlined"
              color="secondary"
              startIcon={<SupportAgentIcon />}
              onClick={handleContactSupport}
            >
              Contact Support
            </Button>
          )}
        </Box>
      </Paper>
    </Box>
  );
}

/**
 * Type guard to check if an error is an ApiError
 */
function isApiError(error: unknown): error is ApiError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    'message' in error &&
    typeof (error as ApiError).status === 'number' &&
    typeof (error as ApiError).message === 'string'
  );
}
