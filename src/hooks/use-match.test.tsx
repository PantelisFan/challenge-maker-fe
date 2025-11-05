/**
 * Tests for useMatch hook
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useMatch } from './use-match';
import { matchApi } from '@/services/api/match.api';
import type { ReactNode } from 'react';

// Mock the match API
vi.mock('@/services/api/match.api', () => ({
  matchApi: {
    getById: vi.fn(),
  },
}));

describe('useMatch', () => {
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

  it('fetches match by id successfully', async () => {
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

    vi.mocked(matchApi.getById).mockResolvedValue(mockMatch);

    const { result } = renderHook(() => useMatch('match1'), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockMatch);
    expect(matchApi.getById).toHaveBeenCalledWith('match1');
  });

  it('handles errors correctly', async () => {
    const mockError = new Error('Match not found');
    vi.mocked(matchApi.getById).mockRejectedValue(mockError);

    const { result } = renderHook(() => useMatch('invalid-match'), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toEqual(mockError);
  });

  it('does not fetch when matchId is empty', () => {
    const { result } = renderHook(() => useMatch(''), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(false);
    expect(matchApi.getById).not.toHaveBeenCalled();
  });

  it('respects enabled option', () => {
    const { result } = renderHook(() => useMatch('match1', { enabled: false }), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(false);
    expect(matchApi.getById).not.toHaveBeenCalled();
  });
});
