/**
 * Tests for useReportMatchResult and useUpdateMatchResult hooks
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useReportMatchResult, useUpdateMatchResult } from './use-report-match-result';
import { matchApi } from '@/services/api/match.api';
import type { ReactNode } from 'react';

// Mock the match API
vi.mock('@/services/api/match.api', () => ({
  matchApi: {
    reportResult: vi.fn(),
    updateResult: vi.fn(),
  },
}));

describe('useReportMatchResult', () => {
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
        mutations: {
          retry: false,
        },
      },
    });
    vi.clearAllMocks();
  });

  it('reports match result successfully', async () => {
    const mockMatch = {
      id: 'match1',
      tournamentId: 'tournament1',
      round: 1,
      matchNumber: 1,
      participant1Id: 'user1',
      participant2Id: 'user2',
      participant1Score: 2,
      participant2Score: 1,
      winnerId: 'user1',
      status: 'completed' as const,
      isThirdPlaceMatch: false,
    };

    vi.mocked(matchApi.reportResult).mockResolvedValue(mockMatch);

    const { result } = renderHook(() => useReportMatchResult(), {
      wrapper: createWrapper(),
    });

    const resultData = {
      participant1Score: 2,
      participant2Score: 1,
      winnerId: 'user1',
    };

    result.current.mutate({
      matchId: 'match1',
      data: resultData,
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(matchApi.reportResult).toHaveBeenCalledWith('match1', resultData);
    expect(result.current.data).toEqual(mockMatch);
  });

  it('handles errors correctly', async () => {
    const mockError = new Error('Failed to report result');
    vi.mocked(matchApi.reportResult).mockRejectedValue(mockError);

    const { result } = renderHook(() => useReportMatchResult(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({
      matchId: 'match1',
      data: {
        participant1Score: 2,
        participant2Score: 1,
        winnerId: 'user1',
      },
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toEqual(mockError);
  });

  it('invalidates related queries on success', async () => {
    const mockMatch = {
      id: 'match1',
      tournamentId: 'tournament1',
      round: 1,
      matchNumber: 1,
      status: 'completed' as const,
      isThirdPlaceMatch: false,
    };

    vi.mocked(matchApi.reportResult).mockResolvedValue(mockMatch);

    const invalidateQueriesSpy = vi.spyOn(queryClient, 'invalidateQueries');

    const { result } = renderHook(() => useReportMatchResult(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({
      matchId: 'match1',
      data: {
        participant1Score: 2,
        participant2Score: 1,
        winnerId: 'user1',
      },
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(invalidateQueriesSpy).toHaveBeenCalledWith({ queryKey: ['match', 'match1'] });
    expect(invalidateQueriesSpy).toHaveBeenCalledWith({ queryKey: ['matches'] });
    expect(invalidateQueriesSpy).toHaveBeenCalledWith({
      queryKey: ['tournament-matches', 'tournament1'],
    });
    expect(invalidateQueriesSpy).toHaveBeenCalledWith({
      queryKey: ['tournament', 'tournament1'],
    });
  });
});

describe('useUpdateMatchResult', () => {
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
        mutations: {
          retry: false,
        },
      },
    });
    vi.clearAllMocks();
  });

  it('updates match result successfully', async () => {
    const mockMatch = {
      id: 'match1',
      tournamentId: 'tournament1',
      round: 1,
      matchNumber: 1,
      participant1Id: 'user1',
      participant2Id: 'user2',
      participant1Score: 3,
      participant2Score: 2,
      winnerId: 'user1',
      status: 'completed' as const,
      isThirdPlaceMatch: false,
    };

    vi.mocked(matchApi.updateResult).mockResolvedValue(mockMatch);

    const { result } = renderHook(() => useUpdateMatchResult(), {
      wrapper: createWrapper(),
    });

    const resultData = {
      participant1Score: 3,
      participant2Score: 2,
      winnerId: 'user1',
    };

    result.current.mutate({
      matchId: 'match1',
      data: resultData,
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(matchApi.updateResult).toHaveBeenCalledWith('match1', resultData);
    expect(result.current.data).toEqual(mockMatch);
  });

  it('handles errors correctly', async () => {
    const mockError = new Error('Failed to update result');
    vi.mocked(matchApi.updateResult).mockRejectedValue(mockError);

    const { result } = renderHook(() => useUpdateMatchResult(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({
      matchId: 'match1',
      data: {
        participant1Score: 3,
        participant2Score: 2,
        winnerId: 'user1',
      },
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toEqual(mockError);
  });
});
