/**
 * Custom hook for updating tournaments with React Query mutation
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tournamentApi } from '@/services/api/tournament.api';
import type { UpdateTournamentDto, Tournament } from '@/types';

interface UpdateTournamentVariables {
  id: string;
  data: UpdateTournamentDto;
}

/**
 * Hook for updating tournaments with automatic cache invalidation
 * Requirements: 17.3
 */
export function useUpdateTournament() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: UpdateTournamentVariables) => tournamentApi.update(id, data),
    onSuccess: (updatedTournament: Tournament) => {
      // Invalidate tournaments list to refetch with updated data
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
      
      // Update the specific tournament in cache
      queryClient.setQueryData(['tournament', updatedTournament.id], updatedTournament);
    },
  });
}
