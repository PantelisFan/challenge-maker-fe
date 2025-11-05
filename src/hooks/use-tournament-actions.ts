/**
 * Custom hook for tournament actions (start, end) with React Query mutations
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tournamentApi } from '@/services/api/tournament.api';
import type { Tournament } from '@/types';

/**
 * Hook for tournament actions (start and end) with automatic cache invalidation
 * Requirements: 18.5
 */
export function useTournamentActions(tournamentId: string) {
  const queryClient = useQueryClient();

  const startTournament = useMutation({
    mutationFn: () => tournamentApi.start(tournamentId),
    onSuccess: (updatedTournament: Tournament) => {
      // Invalidate tournaments list to refetch with updated status
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
      
      // Update the specific tournament in cache
      queryClient.setQueryData(['tournament', tournamentId], updatedTournament);
    },
  });

  const endTournament = useMutation({
    mutationFn: () => tournamentApi.end(tournamentId),
    onSuccess: (updatedTournament: Tournament) => {
      // Invalidate tournaments list to refetch with updated status
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
      
      // Update the specific tournament in cache
      queryClient.setQueryData(['tournament', tournamentId], updatedTournament);
    },
  });

  return {
    startTournament,
    endTournament,
  };
}
