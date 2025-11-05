/**
 * User-friendly error messages for common API error status codes
 */

export interface ErrorMessageConfig {
  title: string;
  message: string;
  action?: string;
}

/**
 * Get user-friendly error message based on status code
 */
export function getErrorMessage(status: number, defaultMessage?: string): ErrorMessageConfig {
  const errorMessages: Record<number, ErrorMessageConfig> = {
    // Client errors (4xx)
    400: {
      title: 'Invalid Request',
      message: defaultMessage || 'The request could not be processed. Please check your input and try again.',
      action: 'Try again',
    },
    401: {
      title: 'Authentication Required',
      message: 'Your session has expired. Please log in again to continue.',
      action: 'Log in',
    },
    403: {
      title: 'Access Denied',
      message: 'You do not have permission to perform this action.',
      action: 'Contact support',
    },
    404: {
      title: 'Not Found',
      message: defaultMessage || 'The requested resource could not be found.',
      action: 'Go back',
    },
    409: {
      title: 'Conflict',
      message: defaultMessage || 'This action conflicts with existing data. Please refresh and try again.',
      action: 'Refresh page',
    },
    422: {
      title: 'Validation Error',
      message: defaultMessage || 'Please check your input and correct any errors.',
      action: 'Try again',
    },
    429: {
      title: 'Too Many Requests',
      message: 'You have made too many requests. Please wait a moment and try again.',
      action: 'Try again later',
    },

    // Server errors (5xx)
    500: {
      title: 'Server Error',
      message: 'An unexpected error occurred on our servers. Please try again later.',
      action: 'Try again',
    },
    502: {
      title: 'Bad Gateway',
      message: 'The server is temporarily unavailable. Please try again in a few moments.',
      action: 'Try again',
    },
    503: {
      title: 'Service Unavailable',
      message: 'The service is temporarily unavailable. Please try again later.',
      action: 'Try again later',
    },
    504: {
      title: 'Gateway Timeout',
      message: 'The request took too long to process. Please try again.',
      action: 'Try again',
    },

    // Network errors (0)
    0: {
      title: 'Connection Error',
      message: 'Unable to connect to the server. Please check your internet connection.',
      action: 'Retry',
    },
  };

  // Return specific error message or default
  return (
    errorMessages[status] || {
      title: 'Error',
      message: defaultMessage || 'An unexpected error occurred. Please try again.',
      action: 'Try again',
    }
  );
}

/**
 * Get a short error message for toast notifications
 */
export function getShortErrorMessage(status: number, defaultMessage?: string): string {
  const config = getErrorMessage(status, defaultMessage);
  return config.message;
}

/**
 * Check if error is a network error
 */
export function isNetworkError(status: number): boolean {
  return status === 0;
}

/**
 * Check if error is a server error
 */
export function isServerError(status: number): boolean {
  return status >= 500 && status < 600;
}

/**
 * Check if error is a client error
 */
export function isClientError(status: number): boolean {
  return status >= 400 && status < 500;
}

/**
 * Check if error is retryable
 */
export function isRetryableError(status: number): boolean {
  // Network errors, timeouts, and server errors are retryable
  return status === 0 || status === 408 || status === 429 || status >= 500;
}
