/**
 * Custom hook for fetching single tournament details with React Query
 */

import { useQuery } from '@tanstack/react-query';
import { tournamentApi } from '@/services/api/tournament.api';

interface UseTournamentOptions {
  enabled?: boolean;
}

/**
 * Hook for fetching single tournament details with caching
 * Requirements: 3.4, 17.2, 17.3, 17.4
 * 
 * Data sharing behavior:
 * - Multiple components requesting the same tournament ID share the same data
 * - React Query deduplicates requests automatically
 * - Single network request even if used in multiple components
 * - All components receive synchronized updates
 */
export function useTournament(tournamentId: string, options: UseTournamentOptions = {}) {
  const { enabled = true } = options;

  return useQuery({
    queryKey: ['tournament', tournamentId],
    queryFn: () => tournamentApi.getById(tournamentId),
    enabled: enabled && !!tournamentId,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}
