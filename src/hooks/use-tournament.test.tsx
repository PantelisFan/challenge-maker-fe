/**
 * Tests for useTournament hook
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTournament } from './use-tournament';
import { tournamentApi } from '@/services/api/tournament.api';
import type { ReactNode } from 'react';

// Mock the tournament API
vi.mock('@/services/api/tournament.api', () => ({
  tournamentApi: {
    getById: vi.fn(),
  },
}));

describe('useTournament', () => {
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

  it('fetches tournament by id successfully', async () => {
    const mockTournament = {
      id: '1',
      name: 'Test Tournament',
      format: 'single-elimination' as const,
      status: 'open' as const,
      maxParticipants: 16,
      isTeamBased: false,
      hasThirdPlaceMatch: false,
      seedingMethod: 'random' as const,
      registrationStartDate: '2024-01-01',
      registrationEndDate: '2024-01-15',
      startDate: '2024-01-20',
      createdBy: 'user1',
      participants: [],
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01',
    };

    vi.mocked(tournamentApi.getById).mockResolvedValue(mockTournament);

    const { result } = renderHook(() => useTournament('1'), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockTournament);
    expect(tournamentApi.getById).toHaveBeenCalledWith('1');
  });

  it('handles errors correctly', async () => {
    const mockError = new Error('Tournament not found');
    vi.mocked(tournamentApi.getById).mockRejectedValue(mockError);

    const { result } = renderHook(() => useTournament('999'), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toEqual(mockError);
  });

  it('does not fetch when tournamentId is empty', () => {
    const { result } = renderHook(() => useTournament(''), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(false);
    expect(tournamentApi.getById).not.toHaveBeenCalled();
  });

  it('respects enabled option', () => {
    const { result } = renderHook(() => useTournament('1', { enabled: false }), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(false);
    expect(tournamentApi.getById).not.toHaveBeenCalled();
  });
});
