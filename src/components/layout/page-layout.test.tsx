import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { PageLayout } from './page-layout';
import { theme } from '@/styles/theme';
import * as AuthContext from '@/contexts/auth-context';

// Mock the auth context
vi.spyOn(AuthContext, 'useAuth');

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => vi.fn(),
    useLocation: () => ({ pathname: '/' }),
  };
});

const renderPageLayout = (props = {}) => {
  return render(
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <PageLayout {...props}>
          <div>Test Content</div>
        </PageLayout>
      </BrowserRouter>
    </ThemeProvider>
  );
};

describe('PageLayout', () => {
  it('renders children content', () => {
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

    renderPageLayout();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('renders header component', () => {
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

    renderPageLayout();
    expect(screen.getByText('Challenge Maker')).toBeInTheDocument();
  });

  it('renders sidebar by default', () => {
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

    renderPageLayout();
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
  });

  it('hides sidebar when showSidebar is false', () => {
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

    renderPageLayout({ showSidebar: false });
    expect(screen.queryByText('Dashboard')).not.toBeInTheDocument();
  });

  it('renders content in main area', () => {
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

    renderPageLayout();
    const mainContent = screen.getByRole('main');
    expect(mainContent).toBeInTheDocument();
    expect(mainContent).toContainElement(screen.getByText('Test Content'));
  });
});
