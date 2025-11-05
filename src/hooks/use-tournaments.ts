/**
 * Custom hook for fetching tournament list with React Query
 */

import { useQuery } from '@tanstack/react-query';
import { tournamentApi } from '@/services/api/tournament.api';
import type { TournamentFilters, PaginationParams } from '@/types';

interface UseTournamentsOptions {
  filters?: TournamentFilters;
  pagination?: PaginationParams;
  enabled?: boolean;
}

/**
 * Hook for fetching tournament list with caching
 * Requirements: 3.1, 17.2, 17.3, 17.4
 * 
 * Data sharing behavior:
 * - Multiple components using the same query key share the same data
 * - React Query automatically deduplicates requests
 * - Only one network request is made even if multiple components mount simultaneously
 * - All components receive updates when the data changes
 */
export function useTournaments(options: UseTournamentsOptions = {}) {
  const { filters, pagination, enabled = true } = options;

  return useQuery({
    queryKey: ['tournaments', filters, pagination],
    queryFn: () => tournamentApi.getAll(filters, pagination),
    enabled,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}
