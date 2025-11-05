/**
 * Unit tests for TournamentStats component
 * Requirements: 18.1, 18.2, 18.3, 18.4, 18.5
 */

import { render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { vi } from 'vitest';
import { TournamentStats } from './tournament-stats';
import type { Tournament } from '@/types/tournament.types';
import type { Match } from '@/types/match.types';

// Mock the hook
vi.mock('@/hooks/use-tournament-matches', () => ({
  useTournamentMatches: vi.fn(),
}));

import { useTournamentMatches } from '@/hooks/use-tournament-matches';
const mockUseTournamentMatches = useTournamentMatches as ReturnType<typeof vi.fn>;

function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
}

function renderWithClient(ui: React.ReactElement) {
  const queryClient = createQueryClient();
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>
  );
}

const mockTournament: Tournament = {
  id: 'tournament-1',
  name: 'Test Tournament',
  format: 'single-elimination',
  status: 'active',
  maxParticipants: 8,
  isTeamGame: false,
  hasThirdPlaceMatch: false,
  seedingType: 'random',
  registrationStartDate: '2024-01-01',
  registrationEndDate: '2024-01-15',
  startTime: '2024-01-20',
  isRunning: true,
  isSeeded: true,
  rounds: 3,
  participants: [
    { id: 'p1', tournamentId: 'tournament-1', userId: 'user1', status: 'active' },
    { id: 'p2', tournamentId: 'tournament-1', userId: 'user2', status: 'active' },
    { id: 'p3', tournamentId: 'tournament-1', userId: 'user3', status: 'eliminated' },
    { id: 'p4', tournamentId: 'tournament-1', userId: 'user4', status: 'eliminated' },
  ],
};

const mockMatches: Match[] = [
  {
    id: 'match-1',
    tournamentId: 'tournament-1',
    round: 1,
    matchNumber: 1,
    participant1Id: 'p1',
    participant2Id: 'p2',
    participant1Score: 10,
    participant2Score: 5,
    winnerId: 'p1',
    status: 'completed',
    isThirdPlaceMatch: false,
  },
  {
    id: 'match-2',
    tournamentId: 'tournament-1',
    round: 1,
    matchNumber: 2,
    participant1Id: 'p3',
    participant2Id: 'p4',
    participant1Score: 8,
    participant2Score: 12,
    winnerId: 'p4',
    status: 'completed',
    isThirdPlaceMatch: false,
  },
  {
    id: 'match-3',
    tournamentId: 'tournament-1',
    round: 2,
    matchNumber: 1,
    participant1Id: 'p1',
    participant2Id: 'p4',
    status: 'in-progress',
    isThirdPlaceMatch: false,
  },
  {
    id: 'match-4',
    tournamentId: 'tournament-1',
    round: 3,
    matchNumber: 1,
    status: 'not-started',
    isThirdPlaceMatch: false,
  },
];

describe('TournamentStats', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('displays loading state while fetching matches', () => {
    mockUseTournamentMatches.mockReturnValue({
      data: undefined,
      isLoading: true,
      error: null,
    } as any);

    renderWithClient(<TournamentStats tournament={mockTournament} />);

    expect(screen.getByText('Loading statistics...')).toBeInTheDocument();
  });

  it('calculates and displays completion percentage correctly', async () => {
    mockUseTournamentMatches.mockReturnValue({
      data: mockMatches,
      isLoading: false,
      error: null,
    } as any);

    renderWithClient(<TournamentStats tournament={mockTournament} />);

    await waitFor(() => {
      // 2 completed out of 4 total = 50%
      expect(screen.getByText('50%')).toBeInTheDocument();
    });
  });

  it('displays correct match statistics', async () => {
    mockUseTournamentMatches.mockReturnValue({
      data: mockMatches,
      isLoading: false,
      error: null,
    } as any);

    renderWithClient(<TournamentStats tournament={mockTournament} />);

    await waitFor(() => {
      expect(screen.getByText('2')).toBeInTheDocument(); // Completed
      expect(screen.getByText('1')).toBeInTheDocument(); // In Progress
      expect(screen.getByText('Matches Remaining')).toBeInTheDocument();
    });
  });

  it('displays total participants count', async () => {
    mockUseTournamentMatches.mockReturnValue({
      data: mockMatches,
      isLoading: false,
      error: null,
    } as any);

    renderWithClient(<TournamentStats tournament={mockTournament} />);

    await waitFor(() => {
      expect(screen.getByText('Total Participants')).toBeInTheDocument();
      expect(screen.getByText('4')).toBeInTheDocument();
    });
  });

  it('displays winner when tournament is completed', async () => {
    const completedTournament: Tournament = {
      ...mockTournament,
      status: 'completed',
    };

    const completedMatches: Match[] = [
      {
        id: 'final-match',
        tournamentId: 'tournament-1',
        round: 3,
        matchNumber: 1,
        participant1Id: 'p1',
        participant2Id: 'p2',
        participant1Score: 15,
        participant2Score: 10,
        winnerId: 'p1',
        status: 'completed',
        isThirdPlaceMatch: false,
      },
    ];

    mockUseTournamentMatches.mockReturnValue({
      data: completedMatches,
      isLoading: false,
      error: null,
    } as any);

    renderWithClient(<TournamentStats tournament={completedTournament} />);

    await waitFor(() => {
      expect(screen.getByText('Tournament Winner')).toBeInTheDocument();
    });
  });

  it('does not display winner when tournament is not completed', async () => {
    mockUseTournamentMatches.mockReturnValue({
      data: mockMatches,
      isLoading: false,
      error: null,
    } as any);

    renderWithClient(<TournamentStats tournament={mockTournament} />);

    await waitFor(() => {
      expect(screen.queryByText('Tournament Winner')).not.toBeInTheDocument();
    });
  });

  it('displays progress bar with correct value', async () => {
    mockUseTournamentMatches.mockReturnValue({
      data: mockMatches,
      isLoading: false,
      error: null,
    } as any);

    renderWithClient(<TournamentStats tournament={mockTournament} />);

    await waitFor(() => {
      expect(screen.getByText('Tournament Progress')).toBeInTheDocument();
      expect(screen.getByText('2 of 4 matches completed')).toBeInTheDocument();
    });
  });

  it('handles empty matches array', async () => {
    mockUseTournamentMatches.mockReturnValue({
      data: [],
      isLoading: false,
      error: null,
    } as any);

    renderWithClient(<TournamentStats tournament={mockTournament} />);

    await waitFor(() => {
      expect(screen.getAllByText('0%').length).toBeGreaterThan(0);
      expect(screen.getByText('0 of 0 matches completed')).toBeInTheDocument();
    });
  });

  it('displays all match status categories', async () => {
    mockUseTournamentMatches.mockReturnValue({
      data: mockMatches,
      isLoading: false,
      error: null,
    } as any);

    renderWithClient(<TournamentStats tournament={mockTournament} />);

    await waitFor(() => {
      expect(screen.getByText('Matches Completed')).toBeInTheDocument();
      expect(screen.getByText('Matches In Progress')).toBeInTheDocument();
      expect(screen.getByText('Matches Remaining')).toBeInTheDocument();
    });
  });

  it('displays tournament rounds information', async () => {
    mockUseTournamentMatches.mockReturnValue({
      data: mockMatches,
      isLoading: false,
      error: null,
    } as any);

    renderWithClient(<TournamentStats tournament={mockTournament} />);

    await waitFor(() => {
      expect(screen.getByText('Total Rounds')).toBeInTheDocument();
      expect(screen.getByText('3')).toBeInTheDocument();
    });
  });

  it('calculates 100% completion when all matches are completed', async () => {
    const allCompletedMatches: Match[] = mockMatches.map((match) => ({
      ...match,
      status: 'completed' as const,
      winnerId: 'p1',
    }));

    mockUseTournamentMatches.mockReturnValue({
      data: allCompletedMatches,
      isLoading: false,
      error: null,
    } as any);

    renderWithClient(<TournamentStats tournament={mockTournament} />);

    await waitFor(() => {
      expect(screen.getAllByText('100%').length).toBeGreaterThan(0);
      expect(screen.getByText('4 of 4 matches completed')).toBeInTheDocument();
    });
  });
});
