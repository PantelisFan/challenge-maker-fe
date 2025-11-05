/**
 * Tests for TeamCreatePage component
 * Requirements: 8.1, 8.2
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TeamCreatePage } from './team-create-page';
import { useCreateTeam } from '@/hooks/use-create-team';
import type { ReactNode } from 'react';

// Mock the hooks and contexts
vi.mock('@/hooks/use-create-team');
vi.mock('@/contexts/notification-context', () => ({
  useToast: () => ({
    showSuccess: vi.fn(),
    showError: vi.fn(),
  }),
}));
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

describe('TeamCreatePage', () => {
  let queryClient: QueryClient;

  const createWrapper = () => {
    return ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>{children}</BrowserRouter>
      </QueryClientProvider>
    );
  };

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        mutations: {
          retry: false,
        },
      },
    });
    vi.clearAllMocks();

    vi.mocked(useCreateTeam).mockReturnValue({
      mutateAsync: vi.fn(),
      isPending: false,
    } as any);
  });

  it('renders create team form', () => {
    const Wrapper = createWrapper();
    render(<TeamCreatePage />, { wrapper: Wrapper });

    expect(screen.getByText('Create New Team')).toBeInTheDocument();
  });

  it('displays back button', () => {
    const Wrapper = createWrapper();
    render(<TeamCreatePage />, { wrapper: Wrapper });

    expect(screen.getByText('Back to Teams')).toBeInTheDocument();
  });

  it('displays form instructions', () => {
    const Wrapper = createWrapper();
    render(<TeamCreatePage />, { wrapper: Wrapper });

    expect(
      screen.getByText(/Create a team to participate in team-based tournaments/)
    ).toBeInTheDocument();
  });
});
