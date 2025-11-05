/**
 * Custom hook for fetching team member details
 * Requirements: 8.3, 17.2
 */

import { useQueries } from '@tanstack/react-query';
import { userApi } from '@/services/api/user.api';
import type { User } from '@/types';

interface TeamMemberWithRole extends User {
  role: 'admin' | 'member';
}

/**
 * Hook for fetching full details of team members
 * Requirements: 8.3, 17.2
 */
export function useTeamMembersDetails(
  memberIds: string[],
  adminIds: string[],
  enabled = true
) {
  const queries = useQueries({
    queries: memberIds.map((userId) => ({
      queryKey: ['user', userId],
      queryFn: () => userApi.getById(userId),
      enabled: enabled && !!userId,
      staleTime: 5 * 60 * 1000, // 5 minutes
    })),
  });

  const isLoading = queries.some((query) => query.isLoading);
  const error = queries.find((query) => query.error)?.error;

  const members: TeamMemberWithRole[] = queries
    .filter((query) => query.data)
    .map((query) => {
      const user = query.data!;
      return {
        ...user,
        role: adminIds.includes(user.id) ? 'admin' : 'member',
      } as TeamMemberWithRole;
    });

  return {
    members,
    isLoading,
    error,
  };
}
