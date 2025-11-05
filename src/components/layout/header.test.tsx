import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { Header } from './header';
import { theme } from '@/styles/theme';
import * as AuthContext from '@/contexts/auth-context';

// Mock the auth context
vi.spyOn(AuthContext, 'useAuth');

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const renderHeader = (props = {}) => {
  return render(
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <Header {...props} />
      </BrowserRouter>
    </ThemeProvider>
  );
};

describe('Header', () => {
  it('renders app logo', () => {
    vi.mocked(AuthContext.useAuth).mockReturnValue({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      login: vi.fn(),
      register: vi.fn(),
      logout: vi.fn(),
      loginWithGoogle: vi.fn(),
      loginWithFacebook: vi.fn(),
      refreshUser: vi.fn(),
    });

    renderHeader();
    // Check for the trophy icon which is part of the logo
    expect(screen.getByText('Challenge Maker')).toBeInTheDocument();
  });

  it('shows login and sign up buttons when not authenticated', () => {
    vi.mocked(AuthContext.useAuth).mockReturnValue({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      login: vi.fn(),
      register: vi.fn(),
      logout: vi.fn(),
      loginWithGoogle: vi.fn(),
      loginWithFacebook: vi.fn(),
      refreshUser: vi.fn(),
    });

    renderHeader();
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign up/i })).toBeInTheDocument();
  });

  it('shows user menu when authenticated', () => {
    vi.mocked(AuthContext.useAuth).mockReturnValue({
      user: {
        id: '1',
        name: 'Test User',
        username: 'testuser',
        email: 'test@example.com',
        role: 'user',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
      },
      isAuthenticated: true,
      isLoading: false,
      login: vi.fn(),
      register: vi.fn(),
      logout: vi.fn(),
      loginWithGoogle: vi.fn(),
      loginWithFacebook: vi.fn(),
      refreshUser: vi.fn(),
    });

    renderHeader();
    expect(screen.getByLabelText(/account of current user/i)).toBeInTheDocument();
  });
});
