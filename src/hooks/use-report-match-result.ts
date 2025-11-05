/**
 * Custom hook for reporting match results with React Query mutation
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { matchApi } from '@/services/api/match.api';
import type { ReportMatchResultDto } from '@/types';

interface ReportMatchResultParams {
  matchId: string;
  data: ReportMatchResultDto;
}

/**
 * Hook for reporting match results with automatic cache invalidation
 * Requirements: 7.3, 7.4, 17.3
 * 
 * Cache invalidation strategy:
 * - Invalidates specific match query for immediate update
 * - Invalidates all matches list to show updated results
 * - Invalidates tournament matches to refresh bracket visualization
 * - Invalidates tournament details to update statistics
 * - All invalidated queries automatically refetch if currently active
 */
export function useReportMatchResult() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ matchId, data }: ReportMatchResultParams) =>
      matchApi.reportResult(matchId, data),
    onSuccess: (updatedMatch) => {
      // Invalidate and trigger automatic refetch of match queries
      queryClient.invalidateQueries({ queryKey: ['match', updatedMatch.id] });
      queryClient.invalidateQueries({ queryKey: ['matches'] });
      
      // Invalidate tournament matches to trigger bracket update
      queryClient.invalidateQueries({
        queryKey: ['tournament-matches', updatedMatch.tournamentId],
      });
      
      // Invalidate tournament details to trigger statistics update
      queryClient.invalidateQueries({
        queryKey: ['tournament', updatedMatch.tournamentId],
      });
    },
  });
}

/**
 * Hook for updating existing match results
 * Requirements: 7.3, 7.4, 17.3
 */
export function useUpdateMatchResult() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ matchId, data }: ReportMatchResultParams) =>
      matchApi.updateResult(matchId, data),
    onSuccess: (updatedMatch) => {
      // Invalidate and refetch match queries
      queryClient.invalidateQueries({ queryKey: ['match', updatedMatch.id] });
      queryClient.invalidateQueries({ queryKey: ['matches'] });
      
      // Invalidate tournament matches to update bracket
      queryClient.invalidateQueries({
        queryKey: ['tournament-matches', updatedMatch.tournamentId],
      });
      
      // Invalidate tournament details to update statistics
      queryClient.invalidateQueries({
        queryKey: ['tournament', updatedMatch.tournamentId],
      });
    },
  });
}
