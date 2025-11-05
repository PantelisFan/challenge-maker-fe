/**
 * Custom hook for creating teams with React Query mutation
 * Requirements: 8.2, 17.3
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { teamApi } from '@/services/api/team.api';
import type { CreateTeamDto } from '@/types';

/**
 * Hook for creating teams with automatic cache invalidation
 * Requirements: 8.2, 17.3
 */
export function useCreateTeam() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTeamDto) => teamApi.create(data),
    onSuccess: () => {
      // Invalidate teams list to refetch with new team
      queryClient.invalidateQueries({ queryKey: ['teams'] });
    },
  });
}
