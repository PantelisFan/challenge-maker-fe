/**
 * Integration tests for TournamentListPage
 * Requirements: 3.1, 3.2, 3.3, 3.4, 3.5
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { TournamentListPage } from './tournament-list-page';
import { tournamentApi } from '@/services/api/tournament.api';
import type { ReactNode } from 'react';

// Mock the tournament API
vi.mock('@/services/api/tournament.api', () => ({
  tournamentApi: {
    getAll: vi.fn(),
  },
}));

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('TournamentListPage', () => {
  let queryClient: QueryClient;

  const createWrapper = () => {
    return ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>{children}</BrowserRouter>
      </QueryClientProvider>
    );
  };

  const mockTournaments = [
    {
      id: '1',
      name: 'Summer Championship',
      description: 'Annual summer tournament',
      format: 'single-elimination' as const,
      status: 'open' as const,
      maxParticipants: 16,
      isTeamBased: false,
      hasThirdPlaceMatch: false,
      seedingMethod: 'random' as const,
      registrationStartDate: '2024-06-01',
      registrationEndDate: '2024-06-15',
      startDate: '2024-06-20',
      createdBy: 'user1',
      participants: [],
      createdAt: '2024-06-01',
      updatedAt: '2024-06-01',
    },
    {
      id: '2',
      name: 'Winter Cup',
      description: 'Winter season tournament',
      format: 'double-elimination' as const,
      status: 'active' as const,
      maxParticipants: 32,
      isTeamBased: true,
      hasThirdPlaceMatch: true,
      seedingMethod: 'ranked' as const,
      registrationStartDate: '2024-12-01',
      registrationEndDate: '2024-12-15',
      startDate: '2024-12-20',
      createdBy: 'user2',
      participants: [],
      createdAt: '2024-12-01',
      updatedAt: '2024-12-01',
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
  });

  it('renders tournament list successfully', async () => {
    vi.mocked(tournamentApi.getAll).mockResolvedValue({
      data: mockTournaments,
      total: 2,
      page: 1,
      pageSize: 20,
      totalPages: 1,
    });

    render(<TournamentListPage />, { wrapper: createWrapper() });

    await waitFor(() => {
      expect(screen.getByText('Tournaments')).toBeInTheDocument();
      expect(screen.getByText('Summer Championship')).toBeInTheDocument();
      expect(screen.getByText('Winter Cup')).toBeInTheDocument();
    });
  });

  it('displays loading state', () => {
    vi.mocked(tournamentApi.getAll).mockImplementation(
      () => new Promise(() => {})
    );

    render(<TournamentListPage />, { wrapper: createWrapper() });

    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('displays error state', async () => {
    vi.mocked(tournamentApi.getAll).mockRejectedValue(
      new Error('Failed to fetch')
    );

    render(<TournamentListPage />, { wrapper: createWrapper() });

    await waitFor(() => {
      expect(
        screen.getByText(/Failed to load tournaments/i)
      ).toBeInTheDocument();
    });
  });

  it('filters tournaments by search query', async () => {
    const user = userEvent.setup();

    vi.mocked(tournamentApi.getAll).mockResolvedValue({
      data: mockTournaments,
      total: 2,
      page: 1,
      pageSize: 20,
      totalPages: 1,
    });

    render(<TournamentListPage />, { wrapper: createWrapper() });

    await waitFor(() => {
      expect(screen.getByText('Summer Championship')).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText('Search tournaments...');
    await user.type(searchInput, 'Summer');

    // Wait for debounce (300ms)
    await waitFor(
      () => {
        expect(tournamentApi.getAll).toHaveBeenCalledWith(
          expect.objectContaining({ search: 'Summer' }),
          expect.any(Object)
        );
      },
      { timeout: 500 }
    );
  });

  it('filters tournaments by status', async () => {
    const user = userEvent.setup();

    vi.mocked(tournamentApi.getAll).mockResolvedValue({
      data: mockTournaments,
      total: 2,
      page: 1,
      pageSize: 20,
      totalPages: 1,
    });

    render(<TournamentListPage />, { wrapper: createWrapper() });

    await waitFor(() => {
      expect(screen.getByText('Summer Championship')).toBeInTheDocument();
    });

    // Get all comboboxes and select the first one (Status)
    const comboboxes = screen.getAllByRole('combobox');
    const statusSelect = comboboxes[0];
    await user.click(statusSelect);

    const activeOption = await screen.findByRole('option', { name: 'Active' });
    await user.click(activeOption);

    await waitFor(() => {
      expect(tournamentApi.getAll).toHaveBeenCalledWith(
        expect.objectContaining({ status: 'active' }),
        expect.any(Object)
      );
    });
  });

  it('filters tournaments by format', async () => {
    const user = userEvent.setup();

    vi.mocked(tournamentApi.getAll).mockResolvedValue({
      data: mockTournaments,
      total: 2,
      page: 1,
      pageSize: 20,
      totalPages: 1,
    });

    render(<TournamentListPage />, { wrapper: createWrapper() });

    await waitFor(() => {
      expect(screen.getByText('Summer Championship')).toBeInTheDocument();
    });

    // Get all comboboxes and select the second one (Format)
    const comboboxes = screen.getAllByRole('combobox');
    const formatSelect = comboboxes[1];
    await user.click(formatSelect);

    const singleElimOption = await screen.findByRole('option', {
      name: 'Single Elimination',
    });
    await user.click(singleElimOption);

    await waitFor(() => {
      expect(tournamentApi.getAll).toHaveBeenCalledWith(
        expect.objectContaining({ format: 'single-elimination' }),
        expect.any(Object)
      );
    });
  });

  it('clears all filters', async () => {
    const user = userEvent.setup();

    vi.mocked(tournamentApi.getAll).mockResolvedValue({
      data: mockTournaments,
      total: 2,
      page: 1,
      pageSize: 20,
      totalPages: 1,
    });

    render(<TournamentListPage />, { wrapper: createWrapper() });

    await waitFor(() => {
      expect(screen.getByText('Summer Championship')).toBeInTheDocument();
    });

    // Add search filter
    const searchInput = screen.getByPlaceholderText('Search tournaments...');
    await user.type(searchInput, 'Summer');

    await waitFor(() => {
      expect(screen.getByText('Clear Filters')).toBeInTheDocument();
    });

    // Clear filters
    const clearButton = screen.getByText('Clear Filters');
    await user.click(clearButton);

    expect(searchInput).toHaveValue('');
  });

  it('displays empty state when no tournaments found', async () => {
    vi.mocked(tournamentApi.getAll).mockResolvedValue({
      data: [],
      total: 0,
      page: 1,
      pageSize: 20,
      totalPages: 0,
    });

    render(<TournamentListPage />, { wrapper: createWrapper() });

    await waitFor(() => {
      expect(screen.getByText('No tournaments found')).toBeInTheDocument();
    });
  });

  it('navigates to tournament detail on card click', async () => {
    const user = userEvent.setup();

    vi.mocked(tournamentApi.getAll).mockResolvedValue({
      data: mockTournaments,
      total: 2,
      page: 1,
      pageSize: 20,
      totalPages: 1,
    });

    render(<TournamentListPage />, { wrapper: createWrapper() });

    await waitFor(() => {
      expect(screen.getByText('Summer Championship')).toBeInTheDocument();
    });

    const tournamentCard = screen.getByText('Summer Championship').closest('button');
    expect(tournamentCard).toBeInTheDocument();

    if (tournamentCard) {
      await user.click(tournamentCard);
      expect(mockNavigate).toHaveBeenCalledWith('/tournament/1');
    }
  });

  it('handles pagination', async () => {
    const user = userEvent.setup();

    vi.mocked(tournamentApi.getAll).mockResolvedValue({
      data: mockTournaments,
      total: 50,
      page: 1,
      pageSize: 20,
      totalPages: 3,
    });

    render(<TournamentListPage />, { wrapper: createWrapper() });

    await waitFor(() => {
      expect(screen.getByText('Summer Championship')).toBeInTheDocument();
    });

    // Check pagination is displayed
    const pagination = screen.getByRole('navigation');
    expect(pagination).toBeInTheDocument();

    // Click page 2 using aria-label
    const page2Button = within(pagination).getByRole('button', { name: /go to page 2/i });
    await user.click(page2Button);

    await waitFor(() => {
      expect(tournamentApi.getAll).toHaveBeenCalledWith(
        expect.any(Object),
        expect.objectContaining({ page: 2 })
      );
    });
  });

  it('displays Create Tournament button and navigates to create page', async () => {
    const user = userEvent.setup();

    vi.mocked(tournamentApi.getAll).mockResolvedValue({
      data: mockTournaments,
      total: 2,
      page: 1,
      pageSize: 20,
      totalPages: 1,
    });

    render(<TournamentListPage />, { wrapper: createWrapper() });

    await waitFor(() => {
      expect(screen.getByText('Summer Championship')).toBeInTheDocument();
    });

    const createButton = screen.getByRole('button', { name: /create tournament/i });
    expect(createButton).toBeInTheDocument();

    await user.click(createButton);
    expect(mockNavigate).toHaveBeenCalledWith('/tournaments/create');
  });
});
