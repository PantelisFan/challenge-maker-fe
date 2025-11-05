/**
 * Custom hook for deleting tournaments with React Query mutation
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tournamentApi } from '@/services/api/tournament.api';

/**
 * Hook for deleting tournaments with automatic cache invalidation
 * Requirements: 17.3
 */
export function useDeleteTournament() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (tournamentId: string) => tournamentApi.delete(tournamentId),
    onSuccess: (_, deletedTournamentId) => {
      // Invalidate tournaments list to refetch without deleted tournament
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
      
      // Remove the specific tournament from cache
      queryClient.removeQueries({ queryKey: ['tournament', deletedTournamentId] });
    },
  });
}
