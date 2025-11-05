/**
 * TournamentCard component - displays tournament summary
 * Requirements: 3.1, 20.2
 */

import { memo } from 'react';
import { Card, CardContent, CardActionArea, Typography, Box, Chip } from '@mui/material';
import { People as PeopleIcon, CalendarToday as CalendarIcon } from '@mui/icons-material';
import type { TournamentSummary, TournamentStatus } from '@/types/tournament.types';

interface TournamentCardProps {
  tournament: TournamentSummary;
  onClick?: (tournament: TournamentSummary) => void;
}

/**
 * Derive tournament status from isRunning and dates
 */
function deriveTournamentStatus(tournament: TournamentSummary): TournamentStatus {
  const now = new Date();
  
  if (tournament.isRunning) {
    return 'active';
  }
  
  if (tournament.endTime) {
    const endTime = new Date(tournament.endTime);
    if (now > endTime) {
      return 'completed';
    }
  }
  
  if (tournament.registrationEndDate) {
    const regEnd = new Date(tournament.registrationEndDate);
    if (now <= regEnd) {
      return 'open';
    }
  }
  
  if (tournament.startTime) {
    const startTime = new Date(tournament.startTime);
    if (now < startTime) {
      return 'open';
    }
  }
  
  return 'draft';
}

const formatLabels: Record<string, string> = {
  'single-elimination': 'Single Elimination',
  'double-elimination': 'Double Elimination',
  'round-robin': 'Round Robin',
  'swiss': 'Swiss',
};

const statusColors: Record<string, 'default' | 'primary' | 'success' | 'error' | 'warning' | 'info'> = {
  draft: 'default',
  open: 'info',
  active: 'primary',
  completed: 'success',
  cancelled: 'error',
};

const statusLabels: Record<string, string> = {
  draft: 'Draft',
  open: 'Open',
  active: 'Active',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export const TournamentCard = memo(function TournamentCard({ tournament, onClick }: TournamentCardProps) {
  const status = deriveTournamentStatus(tournament);
  const participantCount = tournament.participantCount;
  const startDate = tournament.startTime 
    ? new Date(tournament.startTime).toLocaleDateString()
    : 'TBD';
  const endDate = tournament.endTime
    ? new Date(tournament.endTime).toLocaleDateString()
    : null;

  const handleClick = () => {
    onClick?.(tournament);
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
        },
      }}
    >
      <CardActionArea onClick={handleClick} sx={{ flexGrow: 1 }}>
        <CardContent>
          <Box sx={{ mb: 2 }}>
            <Typography variant="h6" component="h3" gutterBottom noWrap>
              {tournament.name}
            </Typography>
            {tournament.description && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  minHeight: '2.5em',
                }}
              >
                {tournament.description}
              </Typography>
            )}
          </Box>

          <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
            <Chip
              label={formatLabels[tournament.format]}
              size="small"
              color="primary"
              variant="outlined"
            />
            <Chip
              label={statusLabels[status]}
              size="small"
              color={statusColors[status]}
            />
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <PeopleIcon fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                {tournament.maxParticipants 
                  ? `${participantCount} / ${tournament.maxParticipants} participants`
                  : `${participantCount} participant${participantCount !== 1 ? 's' : ''}`
                }
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CalendarIcon fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                {startDate}
                {endDate && ` - ${endDate}`}
              </Typography>
            </Box>
            {tournament.isTeamGame && (
              <Chip
                label="Team-Based"
                size="small"
                variant="outlined"
                sx={{ width: 'fit-content' }}
              />
            )}
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
});
