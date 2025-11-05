/**
 * Custom hook for fetching tournament matches with React Query
 */

import { useQuery } from '@tanstack/react-query';
import { matchApi } from '@/services/api/match.api';
import type { MatchFilters } from '@/types/match.types';

interface UseTournamentMatchesOptions {
  enabled?: boolean;
  filters?: MatchFilters;
}

/**
 * Hook for fetching matches for a specific tournament with caching
 * Requirements: 6.1, 17.2, 17.4
 * 
 * Data sharing behavior:
 * - Multiple components viewing the same tournament's matches share data
 * - React Query ensures single network request per unique query key
 * - Bracket and match list components automatically stay synchronized
 */
export function useTournamentMatches(
  tournamentId: string,
  options: UseTournamentMatchesOptions = {}
) {
  const { enabled = true, filters } = options;

  return useQuery({
    queryKey: ['tournament-matches', tournamentId, filters],
    queryFn: () => matchApi.getByTournamentId(tournamentId, filters),
    enabled: enabled && !!tournamentId,
    staleTime: 2 * 60 * 1000, // 2 minutes - matches update more frequently
    gcTime: 5 * 60 * 1000, // 5 minutes
  });
}
