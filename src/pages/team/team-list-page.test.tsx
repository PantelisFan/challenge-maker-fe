/**
 * Tests for TeamListPage component
 * Requirements: 8.5, 19.1
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TeamListPage } from './team-list-page';
import { useTeams } from '@/hooks/use-teams';
import type { ReactNode } from 'react';
import type { Team } from '@/types';

// Mock the hooks
vi.mock('@/hooks/use-teams');
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

const mockTeams: Team[] = [
  {
    id: '1',
    name: 'Team Alpha',
    bio: 'First test team',
    members: [
      { userId: 'user1', role: 'admin', joinedAt: '2024-01-01' },
      { userId: 'user2', role: 'member', joinedAt: '2024-01-02' },
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    name: 'Team Beta',
    bio: 'Second test team',
    members: [
      { userId: 'user3', role: 'admin', joinedAt: '2024-01-01' },
    ],
    createdAt: '2024-01-02T00:00:00Z',
    updatedAt: '2024-01-02T00:00:00Z',
  },
];

describe('TeamListPage', () => {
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
        queries: {
          retry: false,
        },
      },
    });
    vi.clearAllMocks();
  });

  it('renders team list correctly', () => {
    vi.mocked(useTeams).mockReturnValue({
      data: { data: mockTeams, total: 2, page: 1, pageSize: 20, totalPages: 1 },
      isLoading: false,
      error: null,
    } as any);

    const Wrapper = createWrapper();
    render(<TeamListPage />, { wrapper: Wrapper });

    expect(screen.getByText('Teams')).toBeInTheDocument();
    expect(screen.getByText('Team Alpha')).toBeInTheDocument();
    expect(screen.getByText('Team Beta')).toBeInTheDocument();
  });

  it('displays loading state', () => {
    vi.mocked(useTeams).mockReturnValue({
      data: undefined,
      isLoading: true,
      error: null,
    } as any);

    const Wrapper = createWrapper();
    render(<TeamListPage />, { wrapper: Wrapper });

    expect(screen.getByRole('progressbar', { hidden: true })).toBeInTheDocument();
  });

  it('displays error state', () => {
    vi.mocked(useTeams).mockReturnValue({
      data: undefined,
      isLoading: false,
      error: new Error('Failed to load teams'),
    } as any);

    const Wrapper = createWrapper();
    render(<TeamListPage />, { wrapper: Wrapper });

    expect(screen.getByText(/Failed to load teams/)).toBeInTheDocument();
  });

  it('filters teams by search query', async () => {
    vi.mocked(useTeams).mockReturnValue({
      data: { data: mockTeams, total: 2, page: 1, pageSize: 20, totalPages: 1 },
      isLoading: false,
      error: null,
    } as any);

    const Wrapper = createWrapper();
    render(<TeamListPage />, { wrapper: Wrapper });

    const searchInput = screen.getByPlaceholderText(/Search teams/);
    fireEvent.change(searchInput, { target: { value: 'Alpha' } });

    await waitFor(() => {
      expect(screen.getByText('Team Alpha')).toBeInTheDocument();
      expect(screen.queryByText('Team Beta')).not.toBeInTheDocument();
    });
  });

  it('displays empty state when no teams', () => {
    vi.mocked(useTeams).mockReturnValue({
      data: { data: [], total: 0, page: 1, pageSize: 20, totalPages: 0 },
      isLoading: false,
      error: null,
    } as any);

    const Wrapper = createWrapper();
    render(<TeamListPage />, { wrapper: Wrapper });

    expect(screen.getByText('No teams available')).toBeInTheDocument();
  });

  it('displays empty state for no search results', async () => {
    vi.mocked(useTeams).mockReturnValue({
      data: { data: mockTeams, total: 2, page: 1, pageSize: 20, totalPages: 1 },
      isLoading: false,
      error: null,
    } as any);

    const Wrapper = createWrapper();
    render(<TeamListPage />, { wrapper: Wrapper });

    const searchInput = screen.getByPlaceholderText(/Search teams/);
    fireEvent.change(searchInput, { target: { value: 'NonExistent' } });

    await waitFor(() => {
      expect(screen.getByText('No teams found matching your search')).toBeInTheDocument();
    });
  });

  it('renders create team button', () => {
    vi.mocked(useTeams).mockReturnValue({
      data: { data: mockTeams, total: 2, page: 1, pageSize: 20, totalPages: 1 },
      isLoading: false,
      error: null,
    } as any);

    const Wrapper = createWrapper();
    render(<TeamListPage />, { wrapper: Wrapper });

    expect(screen.getAllByText('Create Team')[0]).toBeInTheDocument();
  });
});
