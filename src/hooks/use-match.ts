/**
 * Custom hook for fetching a single match with React Query
 */

import { useQuery } from '@tanstack/react-query';
import { matchApi } from '@/services/api/match.api';

interface UseMatchOptions {
  enabled?: boolean;
}

/**
 * Hook for fetching a single match by ID with caching
 * Requirements: 7.1, 17.2
 */
export function useMatch(matchId: string, options: UseMatchOptions = {}) {
  const { enabled = true } = options;

  return useQuery({
    queryKey: ['match', matchId],
    queryFn: () => matchApi.getById(matchId),
    enabled: enabled && !!matchId,
    staleTime: 2 * 60 * 1000, // 2 minutes
    gcTime: 5 * 60 * 1000, // 5 minutes
  });
}
