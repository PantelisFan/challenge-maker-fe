/**
 * RegisterPage integration tests
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { RegisterPage } from './register-page';
import { AuthProvider } from '@/contexts/auth-context';
import { NotificationProvider } from '@/contexts/notification-context';

// Mock the auth API
vi.mock('@/services/api/auth.api', () => ({
  authApi: {
    register: vi.fn(),
    getCurrentUser: vi.fn(),
  },
}));

// Mock navigation
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

function renderRegisterPage() {
  return render(
    <BrowserRouter>
      <NotificationProvider>
        <AuthProvider>
          <RegisterPage />
        </AuthProvider>
      </NotificationProvider>
    </BrowserRouter>
  );
}

describe('RegisterPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders registration page with form', () => {
    renderRegisterPage();

    expect(
      screen.getByRole('heading', { name: /create account/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /create account/i })
    ).toBeInTheDocument();
  });

  it('renders link to login page', () => {
    renderRegisterPage();

    const signInLink = screen.getByRole('link', { name: /sign in/i });
    expect(signInLink).toBeInTheDocument();
    expect(signInLink).toHaveAttribute('href', '/login');
  });

  it('displays welcome message', () => {
    renderRegisterPage();

    expect(
      screen.getByText(/join challenge maker to create and participate in tournaments/i)
    ).toBeInTheDocument();
  });

  it('handles successful registration', async () => {
    const { authApi } = await import('@/services/api/auth.api');
    const user = userEvent.setup();

    authApi.register.mockResolvedValue({
      user: {
        id: '1',
        email: 'newuser@example.com',
        name: 'New User',
        username: 'newuser',
        role: 'user',
      },
      accessToken: 'token',
      refreshToken: 'refresh',
    });

    renderRegisterPage();

    await user.type(screen.getByLabelText(/full name/i), 'New User');
    await user.type(screen.getByLabelText(/username/i), 'newuser');
    await user.type(screen.getByLabelText(/email/i), 'newuser@example.com');
    await user.type(screen.getByLabelText(/^password$/i), 'Password123');
    await user.type(screen.getByLabelText(/confirm password/i), 'Password123');
    await user.click(screen.getByRole('button', { name: /create account/i }));

    await waitFor(() => {
      expect(authApi.register).toHaveBeenCalledWith({
        name: 'New User',
        username: 'newuser',
        email: 'newuser@example.com',
        password: 'Password123',
      });
    });

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/');
    });
  });

  it('shows password strength indicator', async () => {
    const user = userEvent.setup();
    renderRegisterPage();

    const passwordInput = screen.getByLabelText(/^password$/i);
    await user.type(passwordInput, 'StrongPass123!');

    await waitFor(() => {
      expect(screen.getByText(/password strength:/i)).toBeInTheDocument();
    });
  });
});
