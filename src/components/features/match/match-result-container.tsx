/**
 * MatchResultContainer Component
 * 
 * Container component that integrates MatchDetail and MatchResultForm
 * with permission checks, result submission, and notifications.
 * 
 * Requirements: 7.3, 7.4, 12.3
 */

import { useState } from 'react';
import { Box, Alert, Button } from '@mui/material';
import { MatchDetail } from './match-detail';
import { MatchResultForm } from './match-result-form';
import { useReportMatchResult } from '@/hooks/use-report-match-result';
import { useAuth } from '@/contexts/auth-context';
import { useToast } from '@/contexts/notification-context';
import { canReportMatchResult, getPermissionErrorMessage } from '@/utils/match-permissions';
import type { Match, MatchResult } from '@/types/match.types';
import type { Tournament } from '@/types/tournament.types';

interface MatchResultContainerProps {
  matchId: string;
  tournament?: Tournament;
  participant1Name?: string;
  participant2Name?: string;
  participant1Avatar?: string;
  participant2Avatar?: string;
  userTeamIds?: string[];
}

/**
 * MatchResultContainer component for managing match result reporting
 */
export function MatchResultContainer({
  matchId,
  tournament,
  participant1Name,
  participant2Name,
  participant1Avatar,
  participant2Avatar,
  userTeamIds = [],
}: MatchResultContainerProps) {
  const { user } = useAuth();
  const { showSuccess, showError } = useToast();
  const { mutateAsync: reportResult } = useReportMatchResult();
  const [showForm, setShowForm] = useState(false);
  const [match, setMatch] = useState<Match | null>(null);

  /**
   * Handle match data update from MatchDetail
   */
  const handleMatchLoad = (loadedMatch: Match) => {
    setMatch(loadedMatch);
  };

  /**
   * Check if user has permission to report results
   */
  const hasPermission = match
    ? canReportMatchResult(user, match, tournament, userTeamIds)
    : false;

  /**
   * Handle result submission
   * Requirements: 7.3, 7.4, 12.3
   */
  const handleSubmitResult = async (result: MatchResult) => {
    if (!match) return;

    try {
      await reportResult({
        matchId: match.id,
        data: result,
      });

      showSuccess('Match result reported successfully! The bracket has been updated.');
      setShowForm(false);
    } catch (error) {
      console.error('Failed to report match result:', error);
      showError(
        error instanceof Error
          ? error.message
          : 'Failed to report match result. Please try again.'
      );
      throw error;
    }
  };

  /**
   * Toggle form visibility
   */
  const handleToggleForm = () => {
    setShowForm(!showForm);
  };

  /**
   * Cancel form
   */
  const handleCancelForm = () => {
    setShowForm(false);
  };

  return (
    <Box>
      {/* Match Details */}
      <MatchDetail
        matchId={matchId}
        participant1Name={participant1Name}
        participant2Name={participant2Name}
        participant1Avatar={participant1Avatar}
        participant2Avatar={participant2Avatar}
        canReportResult={hasPermission}
        onReportResult={handleMatchLoad}
      />

      {/* Permission Check and Form */}
      {match && match.status !== 'completed' && (
        <Box sx={{ mt: 3 }}>
          {!hasPermission ? (
            <Alert severity="info">
              {getPermissionErrorMessage(user)}
            </Alert>
          ) : !showForm ? (
            <Button
              variant="contained"
              color="primary"
              onClick={handleToggleForm}
              fullWidth
            >
              Report Match Result
            </Button>
          ) : (
            <Box>
              <MatchResultForm
                match={match}
                participant1Name={participant1Name}
                participant2Name={participant2Name}
                onSubmit={handleSubmitResult}
                onCancel={handleCancelForm}
              />
            </Box>
          )}
        </Box>
      )}

      {/* Completed Match Info */}
      {match && match.status === 'completed' && (
        <Alert severity="success" sx={{ mt: 3 }}>
          This match has been completed. The result has been recorded and the
          bracket has been updated.
        </Alert>
      )}
    </Box>
  );
}
