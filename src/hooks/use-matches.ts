/**
 * Custom hook for fetching matches with React Query
 */

import { useQuery } from '@tanstack/react-query';
import { matchApi } from '@/services/api/match.api';
import type { MatchFilters, PaginationParams } from '@/types';

interface UseMatchesOptions {
  enabled?: boolean;
  filters?: MatchFilters;
  pagination?: PaginationParams;
}

/**
 * Hook for fetching all matches with optional filters and pagination
 * Requirements: 6.1, 17.2, 17.4
 * 
 * Data sharing behavior:
 * - Components with identical filters and pagination share the same data
 * - React Query deduplicates requests automatically
 * - Shorter staleTime (2 minutes) for more frequent updates on match data
 */
export function useMatches(options: UseMatchesOptions = {}) {
  const { enabled = true, filters, pagination } = options;

  return useQuery({
    queryKey: ['matches', filters, pagination],
    queryFn: () => matchApi.getAll(filters, pagination),
    enabled,
    staleTime: 2 * 60 * 1000, // 2 minutes - matches update more frequently
    gcTime: 5 * 60 * 1000, // 5 minutes
  });
}
