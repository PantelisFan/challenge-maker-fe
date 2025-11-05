/**
 * Tests for useMatches hook
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useMatches } from './use-matches';
import { matchApi } from '@/services/api/match.api';
import type { ReactNode } from 'react';

// Mock the match API
vi.mock('@/services/api/match.api', () => ({
  matchApi: {
    getAll: vi.fn(),
  },
}));

describe('useMatches', () => {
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

  it('fetches all matches successfully', async () => {
    const mockMatches = {
      data: [
        {
          id: 'match1',
          tournamentId: 'tournament1',
          round: 1,
          matchNumber: 1,
          status: 'completed' as const,
          isThirdPlaceMatch: false,
        },
        {
          id: 'match2',
          tournamentId: 'tournament1',
          round: 1,
          matchNumber: 2,
          status: 'in-progress' as const,
          isThirdPlaceMatch: false,
        },
      ],
      total: 2,
      page: 1,
      pageSize: 20,
      totalPages: 1,
    };

    vi.mocked(matchApi.getAll).mockResolvedValue(mockMatches);

    const { result } = renderHook(() => useMatches(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockMatches);
    expect(matchApi.getAll).toHaveBeenCalledWith(undefined, undefined);
  });

  it('fetches matches with filters', async () => {
    const mockMatches = {
      data: [],
      total: 0,
      page: 1,
      pageSize: 20,
      totalPages: 0,
    };

    vi.mocked(matchApi.getAll).mockResolvedValue(mockMatches);

    const filters = { status: 'completed' as const, round: 1 };
    const { result } = renderHook(() => useMatches({ filters }), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(matchApi.getAll).toHaveBeenCalledWith(filters, undefined);
  });

  it('fetches matches with pagination', async () => {
    const mockMatches = {
      data: [],
      total: 0,
      page: 2,
      pageSize: 10,
      totalPages: 0,
    };

    vi.mocked(matchApi.getAll).mockResolvedValue(mockMatches);

    const pagination = { page: 2, pageSize: 10 };
    const { result } = renderHook(() => useMatches({ pagination }), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(matchApi.getAll).toHaveBeenCalledWith(undefined, pagination);
  });

  it('respects enabled option', () => {
    const { result } = renderHook(() => useMatches({ enabled: false }), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(false);
    expect(matchApi.getAll).not.toHaveBeenCalled();
  });
});
