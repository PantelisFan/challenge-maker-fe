/**
 * Custom hook for creating tournaments with React Query mutation
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tournamentApi } from '@/services/api/tournament.api';
import type { CreateTournamentDto } from '@/types';

/**
 * Hook for creating tournaments with automatic cache invalidation
 * Requirements: 4.4, 17.3
 * 
 * Cache invalidation strategy:
 * - Invalidates 'tournaments' query to trigger automatic refetch
 * - Sets the new tournament in cache for immediate access
 * - React Query will refetch all active queries with this key
 * - Ensures UI shows the new tournament immediately after creation
 */
export function useCreateTournament() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTournamentDto) => tournamentApi.create(data),
    onSuccess: (createdTournament) => {
      // Invalidate tournaments list to trigger automatic refetch with new tournament
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
      
      // Set the new tournament in cache for immediate access
      queryClient.setQueryData(['tournament', createdTournament.id], createdTournament);
    },
  });
}
