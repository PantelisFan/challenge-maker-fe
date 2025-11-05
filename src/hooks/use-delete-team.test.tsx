/**
 * Tests for useDeleteTeam hook
 * Requirements: 8.3, 17.3
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useDeleteTeam } from './use-delete-team';
import { teamApi } from '@/services/api/team.api';
import type { ReactNode } from 'react';

// Mock the team API
vi.mock('@/services/api/team.api', () => ({
  teamApi: {
    delete: vi.fn(),
  },
}));

describe('useDeleteTeam', () => {
  let queryClient: QueryClient;

  const createWrapper = () => {
    return ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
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

  it('deletes team successfully', async () => {
    vi.mocked(teamApi.delete).mockResolvedValue(undefined);

    const { result } = renderHook(() => useDeleteTeam(), {
      wrapper: createWrapper(),
    });

    result.current.mutate('1');

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(teamApi.delete).toHaveBeenCalledWith('1');
  });

  it('invalidates queries and removes from cache on success', async () => {
    vi.mocked(teamApi.delete).mockResolvedValue(undefined);

    const invalidateQueriesSpy = vi.spyOn(queryClient, 'invalidateQueries');
    const removeQueriesSpy = vi.spyOn(queryClient, 'removeQueries');

    const { result } = renderHook(() => useDeleteTeam(), {
      wrapper: createWrapper(),
    });

    result.current.mutate('1');

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(invalidateQueriesSpy).toHaveBeenCalledWith({ queryKey: ['teams'] });
    expect(removeQueriesSpy).toHaveBeenCalledWith({ queryKey: ['team', '1'] });
  });

  it('handles errors correctly', async () => {
    const mockError = new Error('Failed to delete team');
    vi.mocked(teamApi.delete).mockRejectedValue(mockError);

    const { result } = renderHook(() => useDeleteTeam(), {
      wrapper: createWrapper(),
    });

    result.current.mutate('1');

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toEqual(mockError);
  });
});
