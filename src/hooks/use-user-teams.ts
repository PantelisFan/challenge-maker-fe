/**
 * Custom hook for fetching user's teams
 * Requirements: 5.3, 17.2
 */

import { useQuery } from '@tanstack/react-query';
import { teamApi } from '@/services/api/team.api';
import { useAuth } from '@/contexts/auth-context';

interface UseUserTeamsOptions {
  enabled?: boolean;
}

/**
 * Hook for fetching teams where the current user is a member
 * Requirements: 5.3, 17.2
 */
export function useUserTeams(options: UseUserTeamsOptions = {}) {
  const { user, isAuthenticated } = useAuth();
  const { enabled = true } = options;

  return useQuery({
    queryKey: ['teams', 'user', user?.id],
    queryFn: async () => {
      const response = await teamApi.getAll();
      // Filter teams where current user is a member
      return response.data.filter((team) =>
        team.members.some((member) => member.userId === user?.id)
      );
    },
    enabled: enabled && isAuthenticated && !!user,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
