/**
 * Custom hook for managing team member operations with React Query mutations
 * Requirements: 8.4, 17.3
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { teamApi } from '@/services/api/team.api';
import type { AddTeamMemberDto, Team } from '@/types';

interface AddMemberVariables {
  teamId: string;
  data: AddTeamMemberDto;
}

interface RemoveMemberVariables {
  teamId: string;
  userId: string;
}

/**
 * Hook for managing team member operations (add/remove) with automatic cache invalidation
 * Requirements: 8.4, 17.3
 */
export function useTeamMembers() {
  const queryClient = useQueryClient();

  const addMember = useMutation({
    mutationFn: ({ teamId, data }: AddMemberVariables) => teamApi.addMember(teamId, data),
    onSuccess: (updatedTeam: Team) => {
      // Invalidate teams list to refetch with updated data
      queryClient.invalidateQueries({ queryKey: ['teams'] });
      
      // Update the specific team in cache
      queryClient.setQueryData(['team', updatedTeam.id], updatedTeam);
    },
  });

  const removeMember = useMutation({
    mutationFn: ({ teamId, userId }: RemoveMemberVariables) => teamApi.removeMember(teamId, userId),
    onSuccess: (updatedTeam: Team) => {
      // Invalidate teams list to refetch with updated data
      queryClient.invalidateQueries({ queryKey: ['teams'] });
      
      // Update the specific team in cache
      queryClient.setQueryData(['team', updatedTeam.id], updatedTeam);
    },
  });

  return {
    addMember,
    removeMember,
  };
}
