/**
 * LoginForm component tests
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginForm } from './login-form';

describe('LoginForm', () => {
  const mockOnSubmit = vi.fn();
  const mockOnGoogleLogin = vi.fn();
  const mockOnFacebookLogin = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders username and password fields', () => {
    render(<LoginForm onSubmit={mockOnSubmit} />);

    expect(screen.getByLabelText(/username or email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  it('renders social login buttons when handlers provided', () => {
    render(
      <LoginForm
        onSubmit={mockOnSubmit}
        onGoogleLogin={mockOnGoogleLogin}
        onFacebookLogin={mockOnFacebookLogin}
      />
    );

    expect(
      screen.getByRole('button', { name: /continue with google/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /continue with facebook/i })
    ).toBeInTheDocument();
  });

  it('does not render social login buttons when handlers not provided', () => {
    render(<LoginForm onSubmit={mockOnSubmit} />);

    expect(
      screen.queryByRole('button', { name: /continue with google/i })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /continue with facebook/i })
    ).not.toBeInTheDocument();
  });

  it('shows validation errors for empty fields', async () => {
    const user = userEvent.setup();
    render(<LoginForm onSubmit={mockOnSubmit} />);

    const submitButton = screen.getByRole('button', { name: /sign in/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/username or email is required/i)).toBeInTheDocument();
      expect(screen.getByText(/password is required/i)).toBeInTheDocument();
    });

    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  // Username field accepts any string, so no email validation test needed

  it('shows validation error for short password', async () => {
    const user = userEvent.setup();
    render(<LoginForm onSubmit={mockOnSubmit} />);

    const passwordInput = screen.getByLabelText(/^password$/i);
    await user.type(passwordInput, 'short');
    await user.tab();

    await waitFor(() => {
      expect(
        screen.getByText(/password must be at least 8 characters/i)
      ).toBeInTheDocument();
    });
  });

  it('submits form with valid data', async () => {
    const user = userEvent.setup();
    mockOnSubmit.mockResolvedValue(undefined);

    render(<LoginForm onSubmit={mockOnSubmit} />);

    await user.type(screen.getByLabelText(/username or email/i), 'testuser');
    await user.type(screen.getByLabelText(/^password$/i), 'password123');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        username: 'testuser',
        password: 'password123',
      });
    });
  });

  it('toggles password visibility', async () => {
    const user = userEvent.setup();
    render(<LoginForm onSubmit={mockOnSubmit} />);

    const passwordInput = screen.getByLabelText(/^password$/i);
    expect(passwordInput).toHaveAttribute('type', 'password');

    const toggleButton = screen.getByLabelText(/show password/i);
    await user.click(toggleButton);

    expect(passwordInput).toHaveAttribute('type', 'text');

    await user.click(screen.getByLabelText(/hide password/i));
    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  it('disables form during submission', async () => {
    const user = userEvent.setup();
    mockOnSubmit.mockImplementation(
      () => new Promise((resolve) => setTimeout(resolve, 100))
    );

    render(<LoginForm onSubmit={mockOnSubmit} />);

    await user.type(screen.getByLabelText(/username or email/i), 'testuser');
    await user.type(screen.getByLabelText(/^password$/i), 'password123');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(screen.getByLabelText(/username or email/i)).toBeDisabled();
    expect(screen.getByLabelText(/^password$/i)).toBeDisabled();
    expect(screen.getByRole('button', { name: /signing in/i })).toBeDisabled();
  });

  it('calls Google login handler', async () => {
    const user = userEvent.setup();
    render(
      <LoginForm
        onSubmit={mockOnSubmit}
        onGoogleLogin={mockOnGoogleLogin}
      />
    );

    await user.click(
      screen.getByRole('button', { name: /continue with google/i })
    );

    expect(mockOnGoogleLogin).toHaveBeenCalledTimes(1);
  });

  it('calls Facebook login handler', async () => {
    const user = userEvent.setup();
    render(
      <LoginForm
        onSubmit={mockOnSubmit}
        onFacebookLogin={mockOnFacebookLogin}
      />
    );

    await user.click(
      screen.getByRole('button', { name: /continue with facebook/i })
    );

    expect(mockOnFacebookLogin).toHaveBeenCalledTimes(1);
  });
});
