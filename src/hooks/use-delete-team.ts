/**
 * Custom hook for deleting teams with React Query mutation
 * Requirements: 8.3, 17.3
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { teamApi } from '@/services/api/team.api';

/**
 * Hook for deleting teams with automatic cache invalidation
 * Requirements: 8.3, 17.3
 */
export function useDeleteTeam() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (teamId: string) => teamApi.delete(teamId),
    onSuccess: (_, deletedTeamId) => {
      // Invalidate teams list to refetch without deleted team
      queryClient.invalidateQueries({ queryKey: ['teams'] });
      
      // Remove the specific team from cache
      queryClient.removeQueries({ queryKey: ['team', deletedTeamId] });
    },
  });
}
