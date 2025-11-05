/**
 * Tests for useTeam hook
 * Requirements: 8.3, 17.2
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTeam } from './use-team';
import { teamApi } from '@/services/api/team.api';
import type { ReactNode } from 'react';
import type { Team } from '@/types';

// Mock the team API
vi.mock('@/services/api/team.api', () => ({
  teamApi: {
    getById: vi.fn(),
  },
}));

describe('useTeam', () => {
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

  it('fetches team by id successfully', async () => {
    const mockTeam: Team = {
      id: '1',
      name: 'Team Alpha',
      bio: 'Test team',
      members: [
        {
          userId: 'user1',
          role: 'admin',
          joinedAt: '2024-01-01',
        },
      ],
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01',
    };

    vi.mocked(teamApi.getById).mockResolvedValue(mockTeam);

    const { result } = renderHook(() => useTeam('1'), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockTeam);
    expect(teamApi.getById).toHaveBeenCalledWith('1');
  });

  it('does not fetch when teamId is empty', async () => {
    const { result } = renderHook(() => useTeam(''), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(false);
    expect(teamApi.getById).not.toHaveBeenCalled();
  });

  it('handles errors correctly', async () => {
    const mockError = new Error('Team not found');
    vi.mocked(teamApi.getById).mockRejectedValue(mockError);

    const { result } = renderHook(() => useTeam('1'), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toEqual(mockError);
  });
});
