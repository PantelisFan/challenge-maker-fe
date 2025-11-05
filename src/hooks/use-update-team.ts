/**
 * Custom hook for updating teams with React Query mutation
 * Requirements: 8.3, 17.3
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { teamApi } from '@/services/api/team.api';
import type { UpdateTeamDto, Team } from '@/types';

interface UpdateTeamVariables {
  id: string;
  data: UpdateTeamDto;
}

/**
 * Hook for updating teams with automatic cache invalidation
 * Requirements: 8.3, 17.3
 */
export function useUpdateTeam() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: UpdateTeamVariables) => teamApi.update(id, data),
    onSuccess: (updatedTeam: Team) => {
      // Invalidate teams list to refetch with updated data
      queryClient.invalidateQueries({ queryKey: ['teams'] });
      
      // Update the specific team in cache
      queryClient.setQueryData(['team', updatedTeam.id], updatedTeam);
    },
  });
}
