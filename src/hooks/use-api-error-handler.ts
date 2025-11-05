/**
 * Custom hook for handling API errors with toast notifications
 */

import { useCallback } from 'react';
import { useToast } from '@/contexts/notification-context';
import { getShortErrorMessage, isRetryableError } from '@/utils/error-messages';
import type { ApiError } from '@/types/api.types';

export function useApiErrorHandler() {
  const { showError, showWarning } = useToast();

  const handleError = useCallback(
    (error: unknown, onRetry?: () => void) => {
      // Handle ApiError type
      if (isApiError(error)) {
        // Get user-friendly error message
        const message = error.message || getShortErrorMessage(error.status);

        // Special handling for specific status codes
        switch (error.status) {
          case 401:
            // Authentication errors are handled by the interceptor
            // Only show message if it's not a redirect scenario
            if (!window.location.pathname.includes('/login')) {
              showError(message);
            }
            break;

          case 403:
            showWarning(message);
            break;

          case 422:
            // Validation errors - show field-specific errors if available
            if (error.errors) {
              const errorMessages = Object.entries(error.errors)
                .map(([field, messages]) => `${field}: ${messages.join(', ')}`)
                .join('; ');
              showError(errorMessages);
            } else {
              showError(message);
            }
            break;

          case 429:
            showWarning(message);
            break;

          default:
            // Show error with retry option for retryable errors
            if (isRetryableError(error.status) && onRetry) {
              showError(`${message} Click to retry.`, onRetry);
            } else {
              showError(message);
            }
        }
      } else if (error instanceof Error) {
        // Handle standard Error objects
        showError(error.message);
      } else if (typeof error === 'string') {
        // Handle string errors
        showError(error);
      } else {
        // Handle unknown error types
        showError('An unexpected error occurred.');
      }
    },
    [showError, showWarning]
  );

  return { handleError };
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
