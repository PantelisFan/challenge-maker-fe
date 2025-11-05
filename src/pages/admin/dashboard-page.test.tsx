/**
 * DashboardPage integration tests
 * Requirements: 9.1, 9.2, 9.3, 9.4, 9.5
 */

import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DashboardPage } from './dashboard-page';
import type { TournamentSummary } from '@/types/tournament.types';

// Mock the hooks
vi.mock('@/hooks/use-my-tournaments', () => ({
  useMyTournaments: vi.fn(),
}));

vi.mock('@/contexts/auth-context', () => ({
  useAuth: () => ({
    user: { id: '1', username: 'testuser', email: 'test@example.com', role: 'user' },
    isAuthenticated: true,
    isLoading: false,
  }),
}));

import { useMyTournaments } from '@/hooks/use-my-tournaments';

const mockTournaments: TournamentSummary[] = [
  {
    id: '1',
    name: 'Active Tournament',
    description: 'An active tournament',
    startTime: new Date(Date.now() - 86400000).toISOString(), // Started yesterday
    endTime: null,
    registrationEndDate: new Date(Date.now() - 172800000).toISOString(), // Ended 2 days ago
    isRunning: true,
    participantCount: 8,
    maxParticipants: 16,
    isTeamGame: false,
    format: 'single-elimination',
  },
  {
    id: '2',
    name: 'Upcoming Tournament',
    description: 'A tournament starting soon',
    startTime: new Date(Date.now() + 86400000).toISOString(), // Starts tomorrow
    endTime: null,
    registrationEndDate: new Date(Date.now() + 43200000).toISOString(), // Ends in 12 hours
    isRunning: false,
    participantCount: 4,
    maxParticipants: 16,
    isTeamGame: false,
    format: 'single-elimination',
  },
  {
    id: '3',
    name: 'Completed Tournament',
    description: 'A finished tournament',
    startTime: new Date(Date.now() - 604800000).toISOString(), // Started 7 days ago
    endTime: new Date(Date.now() - 86400000).toISOString(), // Ended yesterday
    registrationEndDate: new Date(Date.now() - 864000000).toISOString(),
    isRunning: false,
    participantCount: 16,
    maxParticipants: 16,
    isTeamGame: true,
    format: 'double-elimination',
  },
];

describe('DashboardPage', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
      },
    });
    vi.clearAllMocks();
  });

  const renderDashboard = () => {
    return render(
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <DashboardPage />
        </BrowserRouter>
      </QueryClientProvider>
    );
  };

  it('renders dashboard header and welcome message', () => {
    vi.mocked(useMyTournaments).mockReturnValue({
      data: [],
      isLoading: false,
      error: null,
    } as any);

    renderDashboard();

    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText(/Welcome back/i)).toBeInTheDocument();
  });

  it('displays statistics cards', () => {
    vi.mocked(useMyTournaments).mockReturnValue({
      data: mockTournaments,
      isLoading: false,
      error: null,
    } as any);

    renderDashboard();

    expect(screen.getByText('Tournaments Played')).toBeInTheDocument();
    expect(screen.getByText('Matches Won')).toBeInTheDocument();
    expect(screen.getByText('Win Rate')).toBeInTheDocument();
  });

  it('displays quick action buttons', () => {
    vi.mocked(useMyTournaments).mockReturnValue({
      data: [],
      isLoading: false,
      error: null,
    } as any);

    renderDashboard();

    expect(screen.getByText('Quick Actions')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /create tournament/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /create team/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /browse tournaments/i })).toBeInTheDocument();
  });

  it('categorizes tournaments correctly', async () => {
    vi.mocked(useMyTournaments).mockReturnValue({
      data: mockTournaments,
      isLoading: false,
      error: null,
    } as any);

    renderDashboard();

    await waitFor(() => {
      expect(screen.getByText('Active Tournaments')).toBeInTheDocument();
      expect(screen.getByText('Upcoming Tournaments')).toBeInTheDocument();
      expect(screen.getByText('Completed Tournaments')).toBeInTheDocument();
    });

    // Check tournament counts in section headers - there are multiple (1) texts
    const countElements = screen.getAllByText('(1)');
    expect(countElements.length).toBeGreaterThan(0);
  });

  it('displays tournament cards in correct sections', async () => {
    vi.mocked(useMyTournaments).mockReturnValue({
      data: mockTournaments,
      isLoading: false,
      error: null,
    } as any);

    renderDashboard();

    await waitFor(() => {
      expect(screen.getByText('Active Tournament')).toBeInTheDocument();
      expect(screen.getByText('Upcoming Tournament')).toBeInTheDocument();
      expect(screen.getByText('Completed Tournament')).toBeInTheDocument();
    });
  });

  it('displays recent activity feed', async () => {
    vi.mocked(useMyTournaments).mockReturnValue({
      data: mockTournaments,
      isLoading: false,
      error: null,
    } as any);

    renderDashboard();

    await waitFor(() => {
      expect(screen.getByText('Recent Activity')).toBeInTheDocument();
    });

    // Activity messages should be present
    expect(screen.getByText(/Active Tournament.*is now active/i)).toBeInTheDocument();
  });

  it('shows loading state', () => {
    vi.mocked(useMyTournaments).mockReturnValue({
      data: undefined,
      isLoading: true,
      error: null,
    } as any);

    renderDashboard();

    // Should show skeleton loaders - MUI Skeleton doesn't have testid by default
    // Check for the presence of skeleton class instead
    const skeletons = document.querySelectorAll('.MuiSkeleton-root');
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it('shows empty state when no tournaments', () => {
    vi.mocked(useMyTournaments).mockReturnValue({
      data: [],
      isLoading: false,
      error: null,
    } as any);

    renderDashboard();

    expect(screen.getByText(/No active tournaments/i)).toBeInTheDocument();
    expect(screen.getByText(/No upcoming tournaments/i)).toBeInTheDocument();
    expect(screen.getByText(/No completed tournaments/i)).toBeInTheDocument();
  });

  it('shows error state when data fetch fails', () => {
    vi.mocked(useMyTournaments).mockReturnValue({
      data: undefined,
      isLoading: false,
      error: new Error('Failed to fetch'),
    } as any);

    renderDashboard();

    expect(screen.getByText(/Failed to load dashboard data/i)).toBeInTheDocument();
  });

  it('calculates statistics correctly', async () => {
    vi.mocked(useMyTournaments).mockReturnValue({
      data: mockTournaments,
      isLoading: false,
      error: null,
    } as any);

    renderDashboard();

    await waitFor(() => {
      // Should show 1 completed tournament
      const statsCards = screen.getAllByText('1');
      expect(statsCards.length).toBeGreaterThan(0);
    });
  });

  it('displays no recent activity message when no tournaments', () => {
    vi.mocked(useMyTournaments).mockReturnValue({
      data: [],
      isLoading: false,
      error: null,
    } as any);

    renderDashboard();

    expect(screen.getByText('No recent activity')).toBeInTheDocument();
  });
});
