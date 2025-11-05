/**
 * MatchDetail Component
 * 
 * Displays comprehensive match information including participants,
 * scores, status, and metadata.
 * 
 * Requirements: 7.1
 */

import { Box, Card, CardContent, Typography, Chip, Divider, Avatar, Grid } from '@mui/material';
import { styled } from '@mui/material/styles';
import { format } from 'date-fns';
import { useMatch } from '@/hooks/use-match';
import { LoadingSpinner } from '@/components/common/loading-spinner';
import type { Match } from '@/types/match.types';

interface MatchDetailProps {
  matchId: string;
  participant1Name?: string;
  participant2Name?: string;
  participant1Avatar?: string;
  participant2Avatar?: string;
  onReportResult?: (match: Match) => void;
  canReportResult?: boolean;
}

const ParticipantCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(2),
  textAlign: 'center',
  height: '100%',
}));

const ScoreDisplay = styled(Typography)(({ theme }) => ({
  fontSize: '3rem',
  fontWeight: 700,
  color: theme.palette.primary.main,
  marginTop: theme.spacing(1),
  marginBottom: theme.spacing(1),
}));

const WinnerBadge = styled(Chip)(({ theme }) => ({
  marginTop: theme.spacing(1),
  fontWeight: 600,
}));

/**
 * Get status color based on match status
 */
function getStatusColor(
  status: Match['status']
): 'default' | 'primary' | 'success' {
  switch (status) {
    case 'not-started':
      return 'default';
    case 'in-progress':
      return 'primary';
    case 'completed':
      return 'success';
    default:
      return 'default';
  }
}

/**
 * Get status label based on match status
 */
function getStatusLabel(status: Match['status']): string {
  switch (status) {
    case 'not-started':
      return 'Not Started';
    case 'in-progress':
      return 'In Progress';
    case 'completed':
      return 'Completed';
    default:
      return 'Unknown';
  }
}

/**
 * MatchDetail component for displaying comprehensive match information
 */
export function MatchDetail({
  matchId,
  participant1Name = 'TBD',
  participant2Name = 'TBD',
  participant1Avatar,
  participant2Avatar,
  onReportResult,
  canReportResult = false,
}: MatchDetailProps) {
  const { data: match, isLoading, error } = useMatch(matchId);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography color="error">
          Failed to load match details. Please try again.
        </Typography>
      </Box>
    );
  }

  if (!match) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography color="text.secondary">Match not found.</Typography>
      </Box>
    );
  }

  const isParticipant1Winner = match.winnerId === match.participant1Id;
  const isParticipant2Winner = match.winnerId === match.participant2Id;

  return (
    <Box>
      {/* Match Header */}
      <Box sx={{ mb: 3 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 2,
          }}
        >
          <Typography variant="h5" component="h2">
            {match.isThirdPlaceMatch
              ? 'Third Place Match'
              : `Round ${match.round} - Match ${match.matchNumber}`}
          </Typography>
          <Chip
            label={getStatusLabel(match.status)}
            color={getStatusColor(match.status)}
            size="medium"
          />
        </Box>

        {/* Match Metadata */}
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          {match.scheduledTime && (
            <Typography variant="body2" color="text.secondary">
              Scheduled: {format(new Date(match.scheduledTime), 'PPp')}
            </Typography>
          )}
          {match.completedAt && (
            <Typography variant="body2" color="text.secondary">
              Completed: {format(new Date(match.completedAt), 'PPp')}
            </Typography>
          )}
        </Box>
      </Box>

      <Divider sx={{ mb: 3 }} />

      {/* Participants */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {/* Participant 1 */}
        <Grid item xs={12} md={5}>
          <ParticipantCard elevation={2}>
            <CardContent>
              <Avatar
                src={participant1Avatar}
                alt={participant1Name}
                sx={{ width: 80, height: 80, mx: 'auto', mb: 2 }}
              >
                {participant1Name.charAt(0)}
              </Avatar>
              <Typography variant="h6" gutterBottom>
                {participant1Name}
              </Typography>
              <ScoreDisplay>
                {match.participant1Score !== undefined &&
                match.participant1Score !== null
                  ? match.participant1Score
                  : '-'}
              </ScoreDisplay>
              {isParticipant1Winner && (
                <WinnerBadge label="Winner" color="success" />
              )}
            </CardContent>
          </ParticipantCard>
        </Grid>

        {/* VS Divider */}
        <Grid
          item
          xs={12}
          md={2}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography variant="h4" color="text.secondary" fontWeight={700}>
            VS
          </Typography>
        </Grid>

        {/* Participant 2 */}
        <Grid item xs={12} md={5}>
          <ParticipantCard elevation={2}>
            <CardContent>
              <Avatar
                src={participant2Avatar}
                alt={participant2Name}
                sx={{ width: 80, height: 80, mx: 'auto', mb: 2 }}
              >
                {participant2Name.charAt(0)}
              </Avatar>
              <Typography variant="h6" gutterBottom>
                {participant2Name}
              </Typography>
              <ScoreDisplay>
                {match.participant2Score !== undefined &&
                match.participant2Score !== null
                  ? match.participant2Score
                  : '-'}
              </ScoreDisplay>
              {isParticipant2Winner && (
                <WinnerBadge label="Winner" color="success" />
              )}
            </CardContent>
          </ParticipantCard>
        </Grid>
      </Grid>

      {/* Report Result Section */}
      {canReportResult && match.status !== 'completed' && onReportResult && (
        <Box sx={{ mt: 3 }}>
          <Divider sx={{ mb: 3 }} />
          <Typography variant="h6" gutterBottom>
            Report Match Result
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            You have permission to report the result for this match.
          </Typography>
          {/* MatchResultForm will be rendered here by parent component */}
        </Box>
      )}

      {/* Additional Match Information */}
      {match.nextMatchId && (
        <Box sx={{ mt: 3 }}>
          <Divider sx={{ mb: 2 }} />
          <Typography variant="body2" color="text.secondary">
            Winner advances to Match {match.nextMatchId}
          </Typography>
        </Box>
      )}
    </Box>
  );
}
