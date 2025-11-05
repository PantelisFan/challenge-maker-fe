/**
 * Integration tests for TournamentDetailPage with different user roles
 * Requirements: 3.4, 5.1, 5.5
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TournamentDetailPage } from './tournament-detail-page';
import { AuthProvider } from '@/contexts/auth-context';
import { NotificationProvider } from '@/contexts/notification-context';
import { tournamentApi } from '@/services/api/tournament.api';
import { matchApi } from '@/services/api/match.api';
import { teamApi } from '@/services/api/team.api';
import type { ReactNode } from 'react';
import type { User } from '@/types/user.types';
import type { Tournament } from '@/types/tournament.types';
import type { Team } from '@/types/team.types';

// Mock APIs
vi.mock('@/services/api/tournament.api', () => ({
  tournamentApi: {
    getById: vi.fn(),
    start: vi.fn(),
    end: vi.fn(),
    delete: vi.fn(),
    register: vi.fn(),
    unregister: vi.fn(),
  },
}));

vi.mock('@/services/api/team.api', () => ({
  teamApi: {
    getAll: vi.fn(),
  },
}));

vi.mock('@/services/api/match.api', () => ({
  matchApi: {
    getByTournamentId: vi.fn(),
  },
}));

vi.mock('@/services/api/auth.api', () => ({
  authApi: {
    getCurrentUser: vi.fn(),
    login: vi.fn(),
    register: vi.fn(),
    logout: vi.fn(),
    loginWithGoogle: vi.fn(),
    loginWithFacebook: vi.fn(),
  },
}));

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('TournamentDetailPage', () => {
  let queryClient: QueryClient;

  const mockTournament: Tournament = {
    id: '1',
    name: 'Summer Championship',
    description: 'Annual summer tournament',
    format: 'single-elimination',
    status: 'open',
    maxParticipants: 16,
    isTeamBased: false,
    hasThirdPlaceMatch: false,
    seedingMethod: 'random',
    registrationStartDate: '2024-06-01',
    registrationEndDate: '2024-06-15',
    startDate: '2024-06-20',
    createdBy: 'admin-user-id',
    participants: [
      {
        id: 'p1',
        tournamentId: '1',
        userId: 'user-id',
        status: 'registered',
      },
    ],
    createdAt: '2024-06-01',
    updatedAt: '2024-06-01',
  };

  const adminUser: User = {
    id: 'admin-user-id',
    username: 'admin',
    email: 'admin@test.com',
    role: 'admin',
    createdAt: '2024-01-01',
  };

  const regularUser: User = {
    id: 'user-id',
    username: 'testuser',
    email: 'user@test.com',
    role: 'user',
    createdAt: '2024-01-01',
  };

  const createWrapper = (user: User | null = null) => {
    // Mock localStorage for auth
    if (user) {
      vi.spyOn(Storage.prototype, 'getItem').mockImplementation((key) => {
        if (key === 'user') return JSON.stringify(user);
        if (key === 'accessToken') return 'mock-token';
        return null;
      });
    }

    return ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AuthProvider>
            <NotificationProvider>
              <Routes>
                <Route path="/tournament/:id" element={children} />
              </Routes>
            </NotificationProvider>
          </AuthProvider>
        </BrowserRouter>
      </QueryClientProvider>
    );
  };

  const mockTeams: Team[] = [
    {
      id: 'team-1',
      name: 'Team Alpha',
      members: [
        { userId: 'user-id', role: 'admin', joinedAt: '2024-01-01' },
      ],
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01',
    },
  ];

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
        },
      },
    });
    vi.clearAllMocks();
    window.history.pushState({}, '', '/tournament/1');
    
    // Mock team API by default
    vi.mocked(teamApi.getAll).mockResolvedValue({
      data: mockTeams,
      total: 1,
      page: 1,
      pageSize: 20,
      totalPages: 1,
    });
  });

  it('renders tournament details successfully', async () => {
    vi.mocked(tournamentApi.getById).mockResolvedValue(mockTournament);
    vi.mocked(matchApi.getByTournamentId).mockResolvedValue([]);

    render(<TournamentDetailPage />, { wrapper: createWrapper(regularUser) });

    await waitFor(() => {
      expect(screen.getByText('Summer Championship')).toBeInTheDocument();
      expect(screen.getByText('Single Elimination')).toBeInTheDocument();
      expect(screen.getByText('Open')).toBeInTheDocument();
    });
  });

  it('displays loading state', () => {
    vi.mocked(tournamentApi.getById).mockImplementation(
      () => new Promise(() => {})
    );

    render(<TournamentDetailPage />, { wrapper: createWrapper(regularUser) });

    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('displays error state', async () => {
    vi.mocked(tournamentApi.getById).mockRejectedValue(
      new Error('Failed to fetch')
    );

    render(<TournamentDetailPage />, { wrapper: createWrapper(regularUser) });

    await waitFor(() => {
      expect(
        screen.getByText(/Failed to load tournament details/i)
      ).toBeInTheDocument();
    });
  });

  it('shows admin controls for admin user', async () => {
    vi.mocked(tournamentApi.getById).mockResolvedValue(mockTournament);
    vi.mocked(matchApi.getByTournamentId).mockResolvedValue([]);

    render(<TournamentDetailPage />, { wrapper: createWrapper(adminUser) });

    await waitFor(() => {
      expect(screen.getByText('Summer Championship')).toBeInTheDocument();
    });

    // Admin should see Edit and Start buttons for open tournament
    expect(screen.getByRole('button', { name: /edit/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /start tournament/i })).toBeInTheDocument();
  });

  it('shows admin controls for tournament creator', async () => {
    const creatorUser: User = {
      ...regularUser,
      id: 'admin-user-id', // Same as tournament createdBy
    };

    vi.mocked(tournamentApi.getById).mockResolvedValue(mockTournament);
    vi.mocked(matchApi.getByTournamentId).mockResolvedValue([]);

    render(<TournamentDetailPage />, { wrapper: createWrapper(creatorUser) });

    await waitFor(() => {
      expect(screen.getByText('Summer Championship')).toBeInTheDocument();
    });

    expect(screen.getByRole('button', { name: /edit/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /start tournament/i })).toBeInTheDocument();
  });

  it('hides admin controls for regular user', async () => {
    vi.mocked(tournamentApi.getById).mockResolvedValue(mockTournament);
    vi.mocked(matchApi.getByTournamentId).mockResolvedValue([]);

    render(<TournamentDetailPage />, { wrapper: createWrapper(regularUser) });

    await waitFor(() => {
      expect(screen.getByText('Summer Championship')).toBeInTheDocument();
    });

    // Regular user should not see admin controls
    expect(screen.queryByRole('button', { name: /edit/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /start tournament/i })).not.toBeInTheDocument();
  });

  it('shows unregister button for registered user', async () => {
    vi.mocked(tournamentApi.getById).mockResolvedValue(mockTournament);
    vi.mocked(matchApi.getByTournamentId).mockResolvedValue([]);

    render(<TournamentDetailPage />, { wrapper: createWrapper(regularUser) });

    await waitFor(() => {
      expect(screen.getByText('Summer Championship')).toBeInTheDocument();
    });

    // User is registered, should see Unregister button
    expect(screen.getByRole('button', { name: /unregister/i })).toBeInTheDocument();
  });

  it('shows register button for non-registered user', async () => {
    const nonRegisteredUser: User = {
      ...regularUser,
      id: 'other-user-id',
    };

    vi.mocked(tournamentApi.getById).mockResolvedValue(mockTournament);
    vi.mocked(matchApi.getByTournamentId).mockResolvedValue([]);

    render(<TournamentDetailPage />, { wrapper: createWrapper(nonRegisteredUser) });

    await waitFor(() => {
      expect(screen.getByText('Summer Championship')).toBeInTheDocument();
    });

    // User is not registered, should see Register button
    expect(screen.getByRole('button', { name: /^register$/i })).toBeInTheDocument();
  });

  it('handles tournament registration for individual', async () => {
    const user = userEvent.setup();
    const nonRegisteredUser: User = {
      ...regularUser,
      id: 'other-user-id',
    };

    const updatedTournament = {
      ...mockTournament,
      participants: [
        ...mockTournament.participants,
        {
          id: 'p2',
          tournamentId: '1',
          userId: 'other-user-id',
          status: 'registered' as const,
        },
      ],
    };

    vi.mocked(tournamentApi.getById).mockResolvedValue(mockTournament);
    vi.mocked(tournamentApi.register).mockResolvedValue(updatedTournament);
    vi.mocked(matchApi.getByTournamentId).mockResolvedValue([]);

    render(<TournamentDetailPage />, { wrapper: createWrapper(nonRegisteredUser) });

    await waitFor(() => {
      expect(screen.getByText('Summer Championship')).toBeInTheDocument();
    });

    // Click register button to open modal
    const registerButton = screen.getByRole('button', { name: /^register$/i });
    await user.click(registerButton);

    // Modal should appear
    await waitFor(() => {
      expect(screen.getByText('Register for Tournament')).toBeInTheDocument();
    });

    // Individual option should be selected by default for non-team tournament
    const individualRadio = screen.getByLabelText('Register as Individual');
    expect(individualRadio).toBeChecked();

    // Click register in modal (get all buttons and click the second one which is in the modal)
    const registerButtons = screen.getAllByRole('button', { name: /^register$/i });
    await user.click(registerButtons[1]);

    await waitFor(() => {
      expect(tournamentApi.register).toHaveBeenCalledWith('1', { teamId: undefined });
    });
  });

  it('handles tournament registration with team', async () => {
    const user = userEvent.setup();
    const nonRegisteredUser: User = {
      ...regularUser,
      id: 'other-user-id',
    };

    const teamTournament = {
      ...mockTournament,
      isTeamBased: true,
      participants: [],
    };

    const updatedTournament = {
      ...teamTournament,
      participants: [
        {
          id: 'p2',
          tournamentId: '1',
          teamId: 'team-1',
          status: 'registered' as const,
        },
      ],
    };

    vi.mocked(tournamentApi.getById).mockResolvedValue(teamTournament);
    vi.mocked(tournamentApi.register).mockResolvedValue(updatedTournament);
    vi.mocked(matchApi.getByTournamentId).mockResolvedValue([]);

    render(<TournamentDetailPage />, { wrapper: createWrapper(nonRegisteredUser) });

    await waitFor(() => {
      expect(screen.getByText('Summer Championship')).toBeInTheDocument();
    });

    // Click register button to open modal
    const registerButton = screen.getByRole('button', { name: /^register$/i });
    await user.click(registerButton);

    // Modal should appear
    await waitFor(() => {
      expect(screen.getByText('Register for Tournament')).toBeInTheDocument();
    });

    // Team option should be selected by default for team tournament
    const teamRadio = screen.getByLabelText('Register with Team');
    expect(teamRadio).toBeChecked();

    // Select a team
    const teamSelect = screen.getByLabelText('Select Team');
    await user.click(teamSelect);
    
    const teamOption = await screen.findByText('Team Alpha');
    await user.click(teamOption);

    // Click register in modal (get all buttons and click the second one which is in the modal)
    const registerButtons = screen.getAllByRole('button', { name: /^register$/i });
    await user.click(registerButtons[1]);

    await waitFor(() => {
      expect(tournamentApi.register).toHaveBeenCalledWith('1', { teamId: 'team-1' });
    });
  });

  it('handles tournament unregistration with confirmation', async () => {
    const user = userEvent.setup();

    const updatedTournament = {
      ...mockTournament,
      participants: [],
    };

    vi.mocked(tournamentApi.getById).mockResolvedValue(mockTournament);
    vi.mocked(tournamentApi.unregister).mockResolvedValue(updatedTournament);
    vi.mocked(matchApi.getByTournamentId).mockResolvedValue([]);

    render(<TournamentDetailPage />, { wrapper: createWrapper(regularUser) });

    await waitFor(() => {
      expect(screen.getByText('Summer Championship')).toBeInTheDocument();
    });

    // Click unregister button to open confirmation dialog
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /unregister/i })).toBeInTheDocument();
    });
    const unregisterButton = screen.getByRole('button', { name: /unregister/i });
    await user.click(unregisterButton);

    // Confirmation dialog should appear
    await waitFor(() => {
      expect(screen.getByText('Unregister from Tournament')).toBeInTheDocument();
    });

    // Confirm unregistration
    const confirmButton = screen.getAllByRole('button', { name: /unregister/i })[1];
    await user.click(confirmButton);

    await waitFor(() => {
      expect(tournamentApi.unregister).toHaveBeenCalledWith('1');
    });
  });

  it('displays all tabs', async () => {
    vi.mocked(tournamentApi.getById).mockResolvedValue(mockTournament);
    vi.mocked(matchApi.getByTournamentId).mockResolvedValue([]);

    render(<TournamentDetailPage />, { wrapper: createWrapper(regularUser) });

    await waitFor(() => {
      expect(screen.getByText('Summer Championship')).toBeInTheDocument();
    });

    expect(screen.getByRole('tab', { name: /overview/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /bracket/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /participants/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /matches/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /stats/i })).toBeInTheDocument();
  });

  it('switches between tabs', async () => {
    const user = userEvent.setup();

    vi.mocked(tournamentApi.getById).mockResolvedValue(mockTournament);
    vi.mocked(matchApi.getByTournamentId).mockResolvedValue([]);

    render(<TournamentDetailPage />, { wrapper: createWrapper(regularUser) });

    await waitFor(() => {
      expect(screen.getByText('Summer Championship')).toBeInTheDocument();
    });

    // Click Participants tab
    const participantsTab = screen.getByRole('tab', { name: /participants/i });
    await user.click(participantsTab);

    await waitFor(() => {
      expect(screen.getByText(/participants \(1 \/ 16\)/i)).toBeInTheDocument();
    });

    // Click Matches tab
    const matchesTab = screen.getByRole('tab', { name: /matches/i });
    await user.click(matchesTab);

    await waitFor(() => {
      expect(screen.getByText(/matches \(0\)/i)).toBeInTheDocument();
    });
  });
});
