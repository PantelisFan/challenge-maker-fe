/**
 * Tests for useTeams hook
 * Requirements: 8.5, 17.2
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTeams } from './use-teams';
import { teamApi } from '@/services/api/team.api';
import type { ReactNode } from 'react';
import type { Team, PaginatedResponse } from '@/types';

// Mock the team API
vi.mock('@/services/api/team.api', () => ({
  teamApi: {
    getAll: vi.fn(),
  },
}));

describe('useTeams', () => {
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

  it('fetches teams successfully', async () => {
    const mockTeams: Team[] = [
      {
        id: '1',
        name: 'Team Alpha',
        bio: 'First team',
        members: [],
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
      },
      {
        id: '2',
        name: 'Team Beta',
        bio: 'Second team',
        members: [],
        createdAt: '2024-01-02',
        updatedAt: '2024-01-02',
      },
    ];

    const mockResponse: PaginatedResponse<Team> = {
      data: mockTeams,
      total: 2,
      page: 1,
      pageSize: 20,
      totalPages: 1,
    };

    vi.mocked(teamApi.getAll).mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useTeams(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockResponse);
    expect(teamApi.getAll).toHaveBeenCalledWith(undefined);
  });

  it('fetches teams with pagination', async () => {
    const mockResponse: PaginatedResponse<Team> = {
      data: [],
      total: 0,
      page: 2,
      pageSize: 10,
      totalPages: 0,
    };

    vi.mocked(teamApi.getAll).mockResolvedValue(mockResponse);

    const { result } = renderHook(
      () => useTeams({ pagination: { page: 2, pageSize: 10 } }),
      {
        wrapper: createWrapper(),
      }
    );

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(teamApi.getAll).toHaveBeenCalledWith({ page: 2, pageSize: 10 });
  });

  it('handles errors correctly', async () => {
    const mockError = new Error('Failed to fetch teams');
    vi.mocked(teamApi.getAll).mockRejectedValue(mockError);

    const { result } = renderHook(() => useTeams(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toEqual(mockError);
  });
});
