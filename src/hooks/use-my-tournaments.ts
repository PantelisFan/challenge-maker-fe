/**
 * Custom hook for fetching current user's tournaments with React Query
 */

import { useQuery } from '@tanstack/react-query';
import { tournamentApi } from '@/services/api/tournament.api';
import { useAuth } from '@/contexts/auth-context';

/**
 * Hook for fetching tournaments where the user is involved (admin, participant, or creator)
 * Requirements: 3.1, 17.2, 17.3
 */
export function useMyTournaments() {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: ['tournaments', 'my-tournaments'],
    queryFn: () => tournamentApi.getMyTournaments(),
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}
