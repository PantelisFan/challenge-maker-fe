/**
 * Custom hook for fetching team list with React Query
 * Requirements: 8.5, 17.2
 */

import { useQuery } from '@tanstack/react-query';
import { teamApi } from '@/services/api/team.api';
import type { PaginationParams } from '@/types';

interface UseTeamsOptions {
  pagination?: PaginationParams;
  enabled?: boolean;
}

/**
 * Hook for fetching team list with caching
 * Requirements: 8.5, 17.2, 17.4
 * 
 * Data sharing behavior:
 * - Multiple components using the same pagination parameters share data
 * - React Query deduplicates requests automatically
 * - Single network request for shared query keys
 */
export function useTeams(options: UseTeamsOptions = {}) {
  const { pagination, enabled = true } = options;

  return useQuery({
    queryKey: ['teams', pagination],
    queryFn: () => teamApi.getAll(pagination),
    enabled,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}

/**
 * Hook for fetching teams associated with the current user
 * Requirements: 8.5, 17.2
 */
export function useMyTeams(enabled = true) {
  return useQuery({
    queryKey: ['teams', 'my-teams'],
    queryFn: () => teamApi.getMyTeams(),
    enabled,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}
