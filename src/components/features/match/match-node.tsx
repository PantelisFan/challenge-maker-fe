/**
 * MatchNode Component
 * 
 * Displays a match node for bracket visualization with participant slots,
 * scores, and status indicators.
 * 
 * Requirements: 6.2, 6.4, 20.2
 */

import { memo } from 'react';
import { Box, Paper, Typography, Chip } from '@mui/material';
import { styled } from '@mui/material/styles';
import type { Match } from '@/types/match.types';

interface MatchNodeProps {
  match: Match;
  participant1Name?: string;
  participant2Name?: string;
  onClick?: (match: Match) => void;
}

const StyledMatchNode = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1.5),
  borderRadius: theme.shape.borderRadius,
  cursor: 'pointer',
  transition: 'all 0.2s ease-in-out',
  minWidth: 200,
  '&:hover': {
    boxShadow: theme.shadows[4],
    transform: 'translateY(-2px)',
  },
}));

const ParticipantSlot = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'isWinner',
})<{ isWinner?: boolean }>(({ theme, isWinner }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: theme.spacing(1),
  marginBottom: theme.spacing(0.5),
  borderRadius: theme.shape.borderRadius / 2,
  backgroundColor: isWinner
    ? theme.palette.success.light
    : theme.palette.background.default,
  border: `1px solid ${
    isWinner ? theme.palette.success.main : theme.palette.divider
  }`,
  fontWeight: isWinner ? 600 : 400,
  '&:last-child': {
    marginBottom: 0,
  },
}));

const ScoreBox = styled(Box)(({ theme }) => ({
  minWidth: 32,
  textAlign: 'center',
  fontWeight: 600,
  fontSize: '1rem',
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
 * MatchNode component for bracket display
 */
export const MatchNode = memo(function MatchNode({
  match,
  participant1Name = 'TBD',
  participant2Name = 'TBD',
  onClick,
}: MatchNodeProps) {
  const handleClick = () => {
    if (onClick) {
      onClick(match);
    }
  };

  const isParticipant1Winner = match.winnerId === match.participant1Id;
  const isParticipant2Winner = match.winnerId === match.participant2Id;

  return (
    <StyledMatchNode elevation={2} onClick={handleClick}>
      {/* Match header with round and status */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 1,
        }}
      >
        <Typography variant="caption" color="text.secondary">
          {match.isThirdPlaceMatch
            ? '3rd Place'
            : `Round ${match.round} - Match ${match.matchNumber}`}
        </Typography>
        <Chip
          label={getStatusLabel(match.status)}
          color={getStatusColor(match.status)}
          size="small"
          sx={{ height: 20, fontSize: '0.7rem' }}
        />
      </Box>

      {/* Participant slots */}
      <Box>
        <ParticipantSlot isWinner={isParticipant1Winner}>
          <Typography
            variant="body2"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              flex: 1,
            }}
          >
            {participant1Name}
          </Typography>
          <ScoreBox>
            {match.participant1Score !== undefined &&
            match.participant1Score !== null
              ? match.participant1Score
              : '-'}
          </ScoreBox>
        </ParticipantSlot>

        <ParticipantSlot isWinner={isParticipant2Winner}>
          <Typography
            variant="body2"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              flex: 1,
            }}
          >
            {participant2Name}
          </Typography>
          <ScoreBox>
            {match.participant2Score !== undefined &&
            match.participant2Score !== null
              ? match.participant2Score
              : '-'}
          </ScoreBox>
        </ParticipantSlot>
      </Box>
    </StyledMatchNode>
  );
});
