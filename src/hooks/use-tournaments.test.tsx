/**
 * Tests for useTournaments hook
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTournaments } from './use-tournaments';
import { tournamentApi } from '@/services/api/tournament.api';
import type { ReactNode } from 'react';

// Mock the tournament API
vi.mock('@/services/api/tournament.api', () => ({
  tournamentApi: {
    getAll: vi.fn(),
  },
}));

describe('useTournaments', () => {
  let queryClient: QueryClient;

  const createWrapper = () => {
    return ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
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

  it('fetches tournaments successfully', async () => {
    const mockTournaments = {
      data: [
        {
          id: '1',
          name: 'Test Tournament',
          format: 'single-elimination',
          status: 'open',
          maxParticipants: 16,
          isTeamBased: false,
          hasThirdPlaceMatch: false,
          seedingMethod: 'random',
          registrationStartDate: '2024-01-01',
          registrationEndDate: '2024-01-15',
          startDate: '2024-01-20',
          createdBy: 'user1',
          participants: [],
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
      ],
      total: 1,
      page: 1,
      pageSize: 20,
      totalPages: 1,
    };

    vi.mocked(tournamentApi.getAll).mockResolvedValue(mockTournaments);

    const { result } = renderHook(() => useTournaments(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockTournaments);
    expect(tournamentApi.getAll).toHaveBeenCalledWith(undefined, undefined);
  });

  it('fetches tournaments with filters', async () => {
    const mockTournaments = {
      data: [],
      total: 0,
      page: 1,
      pageSize: 20,
      totalPages: 0,
    };

    vi.mocked(tournamentApi.getAll).mockResolvedValue(mockTournaments);

    const filters = { status: 'active' as const, format: 'single-elimination' as const };
    const { result } = renderHook(() => useTournaments({ filters }), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(tournamentApi.getAll).toHaveBeenCalledWith(filters, undefined);
  });

  it('fetches tournaments with pagination', async () => {
    const mockTournaments = {
      data: [],
      total: 0,
      page: 2,
      pageSize: 10,
      totalPages: 0,
    };

    vi.mocked(tournamentApi.getAll).mockResolvedValue(mockTournaments);

    const pagination = { page: 2, pageSize: 10 };
    const { result } = renderHook(() => useTournaments({ pagination }), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(tournamentApi.getAll).toHaveBeenCalledWith(undefined, pagination);
  });

  it('handles errors correctly', async () => {
    const mockError = new Error('Failed to fetch tournaments');
    vi.mocked(tournamentApi.getAll).mockRejectedValue(mockError);

    const { result } = renderHook(() => useTournaments(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toEqual(mockError);
  });

  it('respects enabled option', () => {
    const { result } = renderHook(() => useTournaments({ enabled: false }), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(false);
    expect(tournamentApi.getAll).not.toHaveBeenCalled();
  });
});
