/**
 * Tests for useTournamentActions hook
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTournamentActions } from './use-tournament-actions';
import { tournamentApi } from '@/services/api/tournament.api';
import type { ReactNode } from 'react';

// Mock the tournament API
vi.mock('@/services/api/tournament.api', () => ({
  tournamentApi: {
    start: vi.fn(),
    end: vi.fn(),
  },
}));

describe('useTournamentActions', () => {
  let queryClient: QueryClient;

  const createWrapper = () => {
    return ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  };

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

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        mutations: {
          retry: false,
        },
      },
    });
    vi.clearAllMocks();
  });

  describe('startTournament', () => {
    it('starts tournament successfully', async () => {
      const startedTournament = { ...mockTournament, status: 'active' as const };
      vi.mocked(tournamentApi.start).mockResolvedValue(startedTournament);

      const { result } = renderHook(() => useTournamentActions('1'), {
        wrapper: createWrapper(),
      });

      result.current.startTournament.mutate();

      await waitFor(() => {
        expect(result.current.startTournament.isSuccess).toBe(true);
      });

      expect(result.current.startTournament.data).toEqual(startedTournament);
      expect(tournamentApi.start).toHaveBeenCalledWith('1');
    });

    it('invalidates queries on success', async () => {
      const startedTournament = { ...mockTournament, status: 'active' as const };
      vi.mocked(tournamentApi.start).mockResolvedValue(startedTournament);

      const invalidateQueriesSpy = vi.spyOn(queryClient, 'invalidateQueries');
      const setQueryDataSpy = vi.spyOn(queryClient, 'setQueryData');

      const { result } = renderHook(() => useTournamentActions('1'), {
        wrapper: createWrapper(),
      });

      result.current.startTournament.mutate();

      await waitFor(() => {
        expect(result.current.startTournament.isSuccess).toBe(true);
      });

      expect(invalidateQueriesSpy).toHaveBeenCalledWith({ queryKey: ['tournaments'] });
      expect(setQueryDataSpy).toHaveBeenCalledWith(['tournament', '1'], startedTournament);
    });

    it('handles errors correctly', async () => {
      const mockError = new Error('Failed to start tournament');
      vi.mocked(tournamentApi.start).mockRejectedValue(mockError);

      const { result } = renderHook(() => useTournamentActions('1'), {
        wrapper: createWrapper(),
      });

      result.current.startTournament.mutate();

      await waitFor(() => {
        expect(result.current.startTournament.isError).toBe(true);
      });

      expect(result.current.startTournament.error).toEqual(mockError);
    });
  });

  describe('endTournament', () => {
    it('ends tournament successfully', async () => {
      const endedTournament = { ...mockTournament, status: 'completed' as const };
      vi.mocked(tournamentApi.end).mockResolvedValue(endedTournament);

      const { result } = renderHook(() => useTournamentActions('1'), {
        wrapper: createWrapper(),
      });

      result.current.endTournament.mutate();

      await waitFor(() => {
        expect(result.current.endTournament.isSuccess).toBe(true);
      });

      expect(result.current.endTournament.data).toEqual(endedTournament);
      expect(tournamentApi.end).toHaveBeenCalledWith('1');
    });

    it('invalidates queries on success', async () => {
      const endedTournament = { ...mockTournament, status: 'completed' as const };
      vi.mocked(tournamentApi.end).mockResolvedValue(endedTournament);

      const invalidateQueriesSpy = vi.spyOn(queryClient, 'invalidateQueries');
      const setQueryDataSpy = vi.spyOn(queryClient, 'setQueryData');

      const { result } = renderHook(() => useTournamentActions('1'), {
        wrapper: createWrapper(),
      });

      result.current.endTournament.mutate();

      await waitFor(() => {
        expect(result.current.endTournament.isSuccess).toBe(true);
      });

      expect(invalidateQueriesSpy).toHaveBeenCalledWith({ queryKey: ['tournaments'] });
      expect(setQueryDataSpy).toHaveBeenCalledWith(['tournament', '1'], endedTournament);
    });

    it('handles errors correctly', async () => {
      const mockError = new Error('Failed to end tournament');
      vi.mocked(tournamentApi.end).mockRejectedValue(mockError);

      const { result } = renderHook(() => useTournamentActions('1'), {
        wrapper: createWrapper(),
      });

      result.current.endTournament.mutate();

      await waitFor(() => {
        expect(result.current.endTournament.isError).toBe(true);
      });

      expect(result.current.endTournament.error).toEqual(mockError);
    });
  });
});
