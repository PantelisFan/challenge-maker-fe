import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { Sidebar } from './sidebar';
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
    useLocation: () => ({ pathname: '/' }),
  };
});

const renderSidebar = (props = {}) => {
  return render(
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <Sidebar open={true} {...props} />
      </BrowserRouter>
    </ThemeProvider>
  );
};

describe('Sidebar', () => {
  it('renders navigation items', () => {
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

    renderSidebar();
    
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Tournaments')).toBeInTheDocument();
    expect(screen.getByText('Teams')).toBeInTheDocument();
    expect(screen.getByText('Profile')).toBeInTheDocument();
  });

  it('shows admin items for admin users', () => {
    vi.mocked(AuthContext.useAuth).mockReturnValue({
      user: {
        id: '1',
        name: 'Admin User',
        username: 'adminuser',
        email: 'admin@example.com',
        role: 'admin',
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

    renderSidebar();
    
    expect(screen.getByText('Admin Dashboard')).toBeInTheDocument();
  });

  it('does not show admin items for regular users', () => {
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

    renderSidebar();
    
    expect(screen.queryByText('Admin Dashboard')).not.toBeInTheDocument();
  });

  it('navigates when navigation item is clicked', async () => {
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

    const user = userEvent.setup();
    renderSidebar();

    const tournamentsButton = screen.getByText('Tournaments');
    await user.click(tournamentsButton);

    expect(mockNavigate).toHaveBeenCalledWith('/tournaments');
  });
});
