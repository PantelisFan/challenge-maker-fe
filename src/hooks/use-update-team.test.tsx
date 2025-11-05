/**
 * Tests for useUpdateTeam hook
 * Requirements: 8.3, 17.3
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useUpdateTeam } from './use-update-team';
import { teamApi } from '@/services/api/team.api';
import type { ReactNode } from 'react';
import type { UpdateTeamDto, Team } from '@/types';

// Mock the team API
vi.mock('@/services/api/team.api', () => ({
  teamApi: {
    update: vi.fn(),
  },
}));

describe('useUpdateTeam', () => {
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

  it('updates team successfully', async () => {
    const updateData: UpdateTeamDto = {
      name: 'Updated Team',
      bio: 'Updated bio',
    };

    const mockUpdatedTeam: Team = {
      id: '1',
      name: 'Updated Team',
      bio: 'Updated bio',
      members: [],
      createdAt: '2024-01-01',
      updatedAt: '2024-01-02',
    };

    vi.mocked(teamApi.update).mockResolvedValue(mockUpdatedTeam);

    const { result } = renderHook(() => useUpdateTeam(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({ id: '1', data: updateData });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockUpdatedTeam);
    expect(teamApi.update).toHaveBeenCalledWith('1', updateData);
  });

  it('invalidates queries and updates cache on success', async () => {
    const mockUpdatedTeam: Team = {
      id: '1',
      name: 'Updated Team',
      members: [],
      createdAt: '2024-01-01',
      updatedAt: '2024-01-02',
    };

    vi.mocked(teamApi.update).mockResolvedValue(mockUpdatedTeam);

    const invalidateQueriesSpy = vi.spyOn(queryClient, 'invalidateQueries');
    const setQueryDataSpy = vi.spyOn(queryClient, 'setQueryData');

    const { result } = renderHook(() => useUpdateTeam(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({ id: '1', data: { name: 'Updated Team' } });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(invalidateQueriesSpy).toHaveBeenCalledWith({ queryKey: ['teams'] });
    expect(setQueryDataSpy).toHaveBeenCalledWith(['team', '1'], mockUpdatedTeam);
  });

  it('handles errors correctly', async () => {
    const mockError = new Error('Failed to update team');
    vi.mocked(teamApi.update).mockRejectedValue(mockError);

    const { result } = renderHook(() => useUpdateTeam(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({ id: '1', data: { name: 'Updated Team' } });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toEqual(mockError);
  });
});
