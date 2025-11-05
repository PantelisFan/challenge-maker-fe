/**
 * Custom hooks for tournament registration with React Query
 * Requirements: 5.4, 5.5, 12.3, 17.3
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tournamentApi } from '@/services/api/tournament.api';

interface RegisterTournamentParams {
  tournamentId: string;
  teamId?: string;
}

interface UseRegisterTournamentOptions {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

/**
 * Hook for registering for a tournament with cache invalidation and notifications
 * Requirements: 5.4, 12.3, 17.3
 */
export function useRegisterTournament(options?: UseRegisterTournamentOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ tournamentId, teamId }: RegisterTournamentParams) =>
      tournamentApi.register(tournamentId, { teamId }),
    onSuccess: (data, variables) => {
      // Invalidate tournament queries to refetch updated data
      queryClient.invalidateQueries({ queryKey: ['tournament', variables.tournamentId] });
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
      
      // Optionally update the cache directly for immediate UI update
      queryClient.setQueryData(['tournament', variables.tournamentId], data);
      
      // Call custom success callback if provided
      options?.onSuccess?.();
    },
    onError: (error: Error) => {
      // Call custom error callback if provided
      options?.onError?.(error);
    },
  });
}

interface UseUnregisterTournamentOptions {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

/**
 * Hook for unregistering from a tournament with cache invalidation and notifications
 * Requirements: 5.5, 12.3, 17.3
 */
export function useUnregisterTournament(options?: UseUnregisterTournamentOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (tournamentId: string) => tournamentApi.unregister(tournamentId),
    onSuccess: (data, tournamentId) => {
      // Invalidate tournament queries to refetch updated data
      queryClient.invalidateQueries({ queryKey: ['tournament', tournamentId] });
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
      
      // Optionally update the cache directly for immediate UI update
      queryClient.setQueryData(['tournament', tournamentId], data);
      
      // Call custom success callback if provided
      options?.onSuccess?.();
    },
    onError: (error: Error) => {
      // Call custom error callback if provided
      options?.onError?.(error);
    },
  });
}
