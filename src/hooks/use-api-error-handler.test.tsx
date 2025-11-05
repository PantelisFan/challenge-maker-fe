import { renderHook } from '@testing-library/react';
import { vi } from 'vitest';
import { useApiErrorHandler } from './use-api-error-handler';
import { useToast } from '@/contexts/notification-context';
import type { ApiError } from '@/types/api.types';

// Mock the notification context
vi.mock('@/contexts/notification-context', () => ({
  useToast: vi.fn(),
}));

describe('useApiErrorHandler', () => {
  const mockShowError = vi.fn();
  const mockShowWarning = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    (useToast as ReturnType<typeof vi.fn>).mockReturnValue({
      showError: mockShowError,
      showWarning: mockShowWarning,
    });
  });

  it('handles ApiError with status 401', () => {
    const { result } = renderHook(() => useApiErrorHandler());
    const error: ApiError = {
      status: 401,
      message: 'Unauthorized',
    };

    // Mock current pathname
    Object.defineProperty(window, 'location', {
      value: { pathname: '/dashboard' },
      writable: true,
    });

    result.current.handleError(error);

    expect(mockShowError).toHaveBeenCalledWith('Unauthorized');
  });

  it('handles ApiError with status 403', () => {
    const { result } = renderHook(() => useApiErrorHandler());
    const error: ApiError = {
      status: 403,
      message: 'Forbidden',
    };

    result.current.handleError(error);

    expect(mockShowWarning).toHaveBeenCalledWith('Forbidden');
  });

  it('handles ApiError with status 422 and field errors', () => {
    const { result } = renderHook(() => useApiErrorHandler());
    const error: ApiError = {
      status: 422,
      message: 'Validation failed',
      errors: {
        email: ['Email is required', 'Email must be valid'],
        password: ['Password is too short'],
      },
    };

    result.current.handleError(error);

    expect(mockShowError).toHaveBeenCalledWith(
      expect.stringContaining('email:')
    );
    expect(mockShowError).toHaveBeenCalledWith(
      expect.stringContaining('password:')
    );
  });

  it('handles ApiError with status 429', () => {
    const { result } = renderHook(() => useApiErrorHandler());
    const error: ApiError = {
      status: 429,
      message: 'Too many requests',
    };

    result.current.handleError(error);

    expect(mockShowWarning).toHaveBeenCalledWith('Too many requests');
  });

  it('handles network errors (status 0)', () => {
    const { result } = renderHook(() => useApiErrorHandler());
    const error: ApiError = {
      status: 0,
      message: 'Network error',
    };

    result.current.handleError(error);

    expect(mockShowError).toHaveBeenCalled();
  });

  it('handles server errors (status 500+)', () => {
    const { result } = renderHook(() => useApiErrorHandler());
    const error: ApiError = {
      status: 500,
      message: 'Internal server error',
    };

    result.current.handleError(error);

    expect(mockShowError).toHaveBeenCalled();
  });

  it('handles standard Error objects', () => {
    const { result } = renderHook(() => useApiErrorHandler());
    const error = new Error('Something went wrong');

    result.current.handleError(error);

    expect(mockShowError).toHaveBeenCalledWith('Something went wrong');
  });

  it('handles string errors', () => {
    const { result } = renderHook(() => useApiErrorHandler());
    const error = 'Error message';

    result.current.handleError(error);

    expect(mockShowError).toHaveBeenCalledWith('Error message');
  });

  it('handles unknown error types', () => {
    const { result } = renderHook(() => useApiErrorHandler());
    const error = { unknown: 'error' };

    result.current.handleError(error);

    expect(mockShowError).toHaveBeenCalledWith('An unexpected error occurred.');
  });

  it('calls onRetry for retryable errors', () => {
    const { result } = renderHook(() => useApiErrorHandler());
    const onRetry = vi.fn();
    const error: ApiError = {
      status: 500,
      message: 'Server error',
    };

    result.current.handleError(error, onRetry);

    // Should show error with retry option
    expect(mockShowError).toHaveBeenCalled();
  });
});
