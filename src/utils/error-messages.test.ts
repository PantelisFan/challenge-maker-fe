import {
  getErrorMessage,
  getShortErrorMessage,
  isNetworkError,
  isServerError,
  isClientError,
  isRetryableError,
} from './error-messages';

describe('error-messages', () => {
  describe('getErrorMessage', () => {
    it('returns correct message for 400 error', () => {
      const result = getErrorMessage(400);
      expect(result.title).toBe('Invalid Request');
      expect(result.action).toBe('Try again');
    });

    it('returns correct message for 401 error', () => {
      const result = getErrorMessage(401);
      expect(result.title).toBe('Authentication Required');
      expect(result.message).toContain('session has expired');
    });

    it('returns correct message for 403 error', () => {
      const result = getErrorMessage(403);
      expect(result.title).toBe('Access Denied');
      expect(result.message).toContain('permission');
    });

    it('returns correct message for 404 error', () => {
      const result = getErrorMessage(404);
      expect(result.title).toBe('Not Found');
      expect(result.message.toLowerCase()).toContain('could not be found');
    });

    it('returns correct message for 500 error', () => {
      const result = getErrorMessage(500);
      expect(result.title).toBe('Server Error');
      expect(result.message).toContain('unexpected error');
    });

    it('returns correct message for network error (0)', () => {
      const result = getErrorMessage(0);
      expect(result.title).toBe('Connection Error');
      expect(result.message).toContain('internet connection');
    });

    it('uses custom message when provided', () => {
      const customMessage = 'Custom error message';
      const result = getErrorMessage(404, customMessage);
      expect(result.message).toBe(customMessage);
    });

    it('returns default message for unknown status code', () => {
      const result = getErrorMessage(999);
      expect(result.title).toBe('Error');
      expect(result.message).toContain('unexpected error');
    });
  });

  describe('getShortErrorMessage', () => {
    it('returns short message for status code', () => {
      const message = getShortErrorMessage(404);
      expect(message).toBeTruthy();
      expect(typeof message).toBe('string');
    });

    it('uses custom message when provided', () => {
      const customMessage = 'Custom message';
      const message = getShortErrorMessage(404, customMessage);
      expect(message).toBe(customMessage);
    });
  });

  describe('isNetworkError', () => {
    it('returns true for status 0', () => {
      expect(isNetworkError(0)).toBe(true);
    });

    it('returns false for other status codes', () => {
      expect(isNetworkError(404)).toBe(false);
      expect(isNetworkError(500)).toBe(false);
    });
  });

  describe('isServerError', () => {
    it('returns true for 5xx status codes', () => {
      expect(isServerError(500)).toBe(true);
      expect(isServerError(502)).toBe(true);
      expect(isServerError(503)).toBe(true);
    });

    it('returns false for non-5xx status codes', () => {
      expect(isServerError(400)).toBe(false);
      expect(isServerError(404)).toBe(false);
      expect(isServerError(0)).toBe(false);
    });
  });

  describe('isClientError', () => {
    it('returns true for 4xx status codes', () => {
      expect(isClientError(400)).toBe(true);
      expect(isClientError(404)).toBe(true);
      expect(isClientError(422)).toBe(true);
    });

    it('returns false for non-4xx status codes', () => {
      expect(isClientError(500)).toBe(false);
      expect(isClientError(0)).toBe(false);
    });
  });

  describe('isRetryableError', () => {
    it('returns true for network errors', () => {
      expect(isRetryableError(0)).toBe(true);
    });

    it('returns true for timeout errors', () => {
      expect(isRetryableError(408)).toBe(true);
    });

    it('returns true for rate limit errors', () => {
      expect(isRetryableError(429)).toBe(true);
    });

    it('returns true for server errors', () => {
      expect(isRetryableError(500)).toBe(true);
      expect(isRetryableError(502)).toBe(true);
      expect(isRetryableError(503)).toBe(true);
    });

    it('returns false for client errors', () => {
      expect(isRetryableError(400)).toBe(false);
      expect(isRetryableError(404)).toBe(false);
    });
  });
});
