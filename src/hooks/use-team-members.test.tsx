/**
 * Tests for useTeamMembers hook
 * Requirements: 8.4, 17.3
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTeamMembers } from './use-team-members';
import { teamApi } from '@/services/api/team.api';
import type { ReactNode } from 'react';
import type { Team, AddTeamMemberDto } from '@/types';

// Mock the team API
vi.mock('@/services/api/team.api', () => ({
  teamApi: {
    addMember: vi.fn(),
    removeMember: vi.fn(),
  },
}));

describe('useTeamMembers', () => {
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

  describe('addMember', () => {
    it('adds member successfully', async () => {
      const memberData: AddTeamMemberDto = {
        userId: 'user2',
        role: 'member',
      };

      const mockUpdatedTeam: Team = {
        id: '1',
        name: 'Team Alpha',
        members: [
          { userId: 'user1', role: 'admin', joinedAt: '2024-01-01' },
          { userId: 'user2', role: 'member', joinedAt: '2024-01-02' },
        ],
        createdAt: '2024-01-01',
        updatedAt: '2024-01-02',
      };

      vi.mocked(teamApi.addMember).mockResolvedValue(mockUpdatedTeam);

      const { result } = renderHook(() => useTeamMembers(), {
        wrapper: createWrapper(),
      });

      result.current.addMember.mutate({ teamId: '1', data: memberData });

      await waitFor(() => {
        expect(result.current.addMember.isSuccess).toBe(true);
      });

      expect(result.current.addMember.data).toEqual(mockUpdatedTeam);
      expect(teamApi.addMember).toHaveBeenCalledWith('1', memberData);
    });

    it('invalidates queries and updates cache on add success', async () => {
      const mockUpdatedTeam: Team = {
        id: '1',
        name: 'Team Alpha',
        members: [
          { userId: 'user1', role: 'admin', joinedAt: '2024-01-01' },
          { userId: 'user2', role: 'member', joinedAt: '2024-01-02' },
        ],
        createdAt: '2024-01-01',
        updatedAt: '2024-01-02',
      };

      vi.mocked(teamApi.addMember).mockResolvedValue(mockUpdatedTeam);

      const invalidateQueriesSpy = vi.spyOn(queryClient, 'invalidateQueries');
      const setQueryDataSpy = vi.spyOn(queryClient, 'setQueryData');

      const { result } = renderHook(() => useTeamMembers(), {
        wrapper: createWrapper(),
      });

      result.current.addMember.mutate({
        teamId: '1',
        data: { userId: 'user2', role: 'member' },
      });

      await waitFor(() => {
        expect(result.current.addMember.isSuccess).toBe(true);
      });

      expect(invalidateQueriesSpy).toHaveBeenCalledWith({ queryKey: ['teams'] });
      expect(setQueryDataSpy).toHaveBeenCalledWith(['team', '1'], mockUpdatedTeam);
    });

    it('handles add member errors correctly', async () => {
      const mockError = new Error('Failed to add member');
      vi.mocked(teamApi.addMember).mockRejectedValue(mockError);

      const { result } = renderHook(() => useTeamMembers(), {
        wrapper: createWrapper(),
      });

      result.current.addMember.mutate({
        teamId: '1',
        data: { userId: 'user2', role: 'member' },
      });

      await waitFor(() => {
        expect(result.current.addMember.isError).toBe(true);
      });

      expect(result.current.addMember.error).toEqual(mockError);
    });
  });

  describe('removeMember', () => {
    it('removes member successfully', async () => {
      const mockUpdatedTeam: Team = {
        id: '1',
        name: 'Team Alpha',
        members: [{ userId: 'user1', role: 'admin', joinedAt: '2024-01-01' }],
        createdAt: '2024-01-01',
        updatedAt: '2024-01-02',
      };

      vi.mocked(teamApi.removeMember).mockResolvedValue(mockUpdatedTeam);

      const { result } = renderHook(() => useTeamMembers(), {
        wrapper: createWrapper(),
      });

      result.current.removeMember.mutate({ teamId: '1', userId: 'user2' });

      await waitFor(() => {
        expect(result.current.removeMember.isSuccess).toBe(true);
      });

      expect(result.current.removeMember.data).toEqual(mockUpdatedTeam);
      expect(teamApi.removeMember).toHaveBeenCalledWith('1', 'user2');
    });

    it('invalidates queries and updates cache on remove success', async () => {
      const mockUpdatedTeam: Team = {
        id: '1',
        name: 'Team Alpha',
        members: [{ userId: 'user1', role: 'admin', joinedAt: '2024-01-01' }],
        createdAt: '2024-01-01',
        updatedAt: '2024-01-02',
      };

      vi.mocked(teamApi.removeMember).mockResolvedValue(mockUpdatedTeam);

      const invalidateQueriesSpy = vi.spyOn(queryClient, 'invalidateQueries');
      const setQueryDataSpy = vi.spyOn(queryClient, 'setQueryData');

      const { result } = renderHook(() => useTeamMembers(), {
        wrapper: createWrapper(),
      });

      result.current.removeMember.mutate({ teamId: '1', userId: 'user2' });

      await waitFor(() => {
        expect(result.current.removeMember.isSuccess).toBe(true);
      });

      expect(invalidateQueriesSpy).toHaveBeenCalledWith({ queryKey: ['teams'] });
      expect(setQueryDataSpy).toHaveBeenCalledWith(['team', '1'], mockUpdatedTeam);
    });

    it('handles remove member errors correctly', async () => {
      const mockError = new Error('Failed to remove member');
      vi.mocked(teamApi.removeMember).mockRejectedValue(mockError);

      const { result } = renderHook(() => useTeamMembers(), {
        wrapper: createWrapper(),
      });

      result.current.removeMember.mutate({ teamId: '1', userId: 'user2' });

      await waitFor(() => {
        expect(result.current.removeMember.isError).toBe(true);
      });

      expect(result.current.removeMember.error).toEqual(mockError);
    });
  });
});
