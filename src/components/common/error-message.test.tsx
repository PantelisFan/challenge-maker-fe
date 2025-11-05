import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import { ErrorMessage } from './error-message';
import type { ApiError } from '@/types/api.types';

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('ErrorMessage', () => {
  it('renders error message for ApiError', () => {
    const error: ApiError = {
      status: 404,
      message: 'Resource not found',
    };

    renderWithRouter(<ErrorMessage error={error} />);

    expect(screen.getByText('Not Found')).toBeInTheDocument();
    expect(screen.getByText(/resource not found/i)).toBeInTheDocument();
  });

  it('renders error message for standard Error', () => {
    const error = new Error('Something went wrong');

    renderWithRouter(<ErrorMessage error={error} />);

    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
  });

  it('renders retry button when onRetry is provided', () => {
    const handleRetry = vi.fn();
    const error: ApiError = {
      status: 500,
      message: 'Server error',
    };

    renderWithRouter(<ErrorMessage error={error} onRetry={handleRetry} />);

    const retryButton = screen.getByRole('button', { name: /try again/i });
    expect(retryButton).toBeInTheDocument();

    fireEvent.click(retryButton);
    expect(handleRetry).toHaveBeenCalledTimes(1);
  });

  it('renders contact support button when showContactSupport is true', () => {
    const error: ApiError = {
      status: 500,
      message: 'Server error',
    };

    renderWithRouter(<ErrorMessage error={error} showContactSupport={true} />);

    expect(screen.getByRole('button', { name: /contact support/i })).toBeInTheDocument();
  });

  it('renders go home button when showGoHome is true', () => {
    const error: ApiError = {
      status: 404,
      message: 'Not found',
    };

    renderWithRouter(<ErrorMessage error={error} showGoHome={true} />);

    expect(screen.getByRole('button', { name: /go home/i })).toBeInTheDocument();
  });

  it('renders compact version when compact is true', () => {
    const error: ApiError = {
      status: 400,
      message: 'Bad request',
    };

    renderWithRouter(<ErrorMessage error={error} compact={true} />);

    // Compact version should not have the full error title
    expect(screen.queryByText('Invalid Request')).not.toBeInTheDocument();
    // But should have the message
    expect(screen.getByText(/bad request/i)).toBeInTheDocument();
  });

  it('displays error code for API errors', () => {
    const error: ApiError = {
      status: 403,
      message: 'Forbidden',
    };

    renderWithRouter(<ErrorMessage error={error} />);

    expect(screen.getByText(/error code: 403/i)).toBeInTheDocument();
  });
});
