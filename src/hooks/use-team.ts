/**
 * Custom hook for fetching single team details with React Query
 * Requirements: 8.3, 17.2
 */

import { useQuery } from '@tanstack/react-query';
import { teamApi } from '@/services/api/team.api';

interface UseTeamOptions {
  enabled?: boolean;
}

/**
 * Hook for fetching single team details with caching
 * Requirements: 8.3, 17.2
 */
export function useTeam(teamId: string, options: UseTeamOptions = {}) {
  const { enabled = true } = options;

  return useQuery({
    queryKey: ['team', teamId],
    queryFn: () => teamApi.getById(teamId),
    enabled: enabled && !!teamId,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}
