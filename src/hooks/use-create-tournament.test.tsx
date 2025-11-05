/**
 * Tests for useCreateTournament hook
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useCreateTournament } from './use-create-tournament';
import { tournamentApi } from '@/services/api/tournament.api';
import type { ReactNode } from 'react';
import type { CreateTournamentDto } from '@/types';

// Mock the tournament API
vi.mock('@/services/api/tournament.api', () => ({
  tournamentApi: {
    create: vi.fn(),
  },
}));

describe('useCreateTournament', () => {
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

  it('creates tournament successfully', async () => {
    const newTournamentData: CreateTournamentDto = {
      name: 'New Tournament',
      format: 'single-elimination',
      maxParticipants: 16,
      isTeamBased: false,
      hasThirdPlaceMatch: false,
      seedingMethod: 'random',
      registrationStartDate: '2024-01-01',
      registrationEndDate: '2024-01-15',
      startDate: '2024-01-20',
    };

    const mockCreatedTournament = {
      id: '1',
      ...newTournamentData,
      status: 'draft' as const,
      createdBy: 'user1',
      participants: [],
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01',
    };

    vi.mocked(tournamentApi.create).mockResolvedValue(mockCreatedTournament);

    const { result } = renderHook(() => useCreateTournament(), {
      wrapper: createWrapper(),
    });

    result.current.mutate(newTournamentData);

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockCreatedTournament);
    expect(tournamentApi.create).toHaveBeenCalledWith(newTournamentData);
  });

  it('invalidates tournaments query on success', async () => {
    const mockCreatedTournament = {
      id: '1',
      name: 'New Tournament',
      format: 'single-elimination' as const,
      status: 'draft' as const,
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

    vi.mocked(tournamentApi.create).mockResolvedValue(mockCreatedTournament);

    const invalidateQueriesSpy = vi.spyOn(queryClient, 'invalidateQueries');
    const setQueryDataSpy = vi.spyOn(queryClient, 'setQueryData');

    const { result } = renderHook(() => useCreateTournament(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({
      name: 'New Tournament',
      format: 'single-elimination',
      maxParticipants: 16,
      isTeamBased: false,
      hasThirdPlaceMatch: false,
      seedingMethod: 'random',
      registrationStartDate: '2024-01-01',
      registrationEndDate: '2024-01-15',
      startDate: '2024-01-20',
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(invalidateQueriesSpy).toHaveBeenCalledWith({ queryKey: ['tournaments'] });
    expect(setQueryDataSpy).toHaveBeenCalledWith(['tournament', '1'], mockCreatedTournament);
  });

  it('handles errors correctly', async () => {
    const mockError = new Error('Failed to create tournament');
    vi.mocked(tournamentApi.create).mockRejectedValue(mockError);

    const { result } = renderHook(() => useCreateTournament(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({
      name: 'New Tournament',
      format: 'single-elimination',
      maxParticipants: 16,
      isTeamBased: false,
      hasThirdPlaceMatch: false,
      seedingMethod: 'random',
      registrationStartDate: '2024-01-01',
      registrationEndDate: '2024-01-15',
      startDate: '2024-01-20',
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toEqual(mockError);
  });
});
