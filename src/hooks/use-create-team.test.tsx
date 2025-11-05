/**
 * Tests for useCreateTeam hook
 * Requirements: 8.2, 17.3
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useCreateTeam } from './use-create-team';
import { teamApi } from '@/services/api/team.api';
import type { ReactNode } from 'react';
import type { CreateTeamDto, Team } from '@/types';

// Mock the team API
vi.mock('@/services/api/team.api', () => ({
  teamApi: {
    create: vi.fn(),
  },
}));

describe('useCreateTeam', () => {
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

  it('creates team successfully', async () => {
    const newTeamData: CreateTeamDto = {
      name: 'New Team',
      bio: 'Test team',
      memberIds: ['user1', 'user2'],
      adminIds: ['user1'],
    };

    const mockCreatedTeam: Team = {
      id: '1',
      name: 'New Team',
      bio: 'Test team',
      members: [
        { userId: 'user1', role: 'admin', joinedAt: '2024-01-01' },
        { userId: 'user2', role: 'member', joinedAt: '2024-01-01' },
      ],
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01',
    };

    vi.mocked(teamApi.create).mockResolvedValue(mockCreatedTeam);

    const { result } = renderHook(() => useCreateTeam(), {
      wrapper: createWrapper(),
    });

    result.current.mutate(newTeamData);

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockCreatedTeam);
    expect(teamApi.create).toHaveBeenCalledWith(newTeamData);
  });

  it('invalidates teams query on success', async () => {
    const mockCreatedTeam: Team = {
      id: '1',
      name: 'New Team',
      members: [],
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01',
    };

    vi.mocked(teamApi.create).mockResolvedValue(mockCreatedTeam);

    const invalidateQueriesSpy = vi.spyOn(queryClient, 'invalidateQueries');

    const { result } = renderHook(() => useCreateTeam(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({
      name: 'New Team',
      memberIds: [],
      adminIds: [],
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(invalidateQueriesSpy).toHaveBeenCalledWith({ queryKey: ['teams'] });
  });

  it('handles errors correctly', async () => {
    const mockError = new Error('Failed to create team');
    vi.mocked(teamApi.create).mockRejectedValue(mockError);

    const { result } = renderHook(() => useCreateTeam(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({
      name: 'New Team',
      memberIds: [],
      adminIds: [],
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toEqual(mockError);
  });
});
