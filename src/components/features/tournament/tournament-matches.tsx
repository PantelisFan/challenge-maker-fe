/**
 * Tournament matches tab component with filterable match list
 * Requirements: 19.3, 16.2
 */

import { useState, useMemo } from 'react';
import { List as VirtualList } from 'react-window';
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  ListItem,
  ListItemText,
  Typography,
  Paper,
  Chip,
  Stack,
  Grid,
  CircularProgress,
  Alert,
} from '@mui/material';
import { useTournamentMatches } from '@/hooks/use-tournament-matches';
import type { Match, MatchStatus } from '@/types/match.types';

interface TournamentMatchesProps {
  tournamentId: string;
}

const statusColors: Record<MatchStatus, 'default' | 'primary' | 'success' | 'error' | 'warning'> = {
  'not-started': 'default',
  'in-progress': 'primary',
  'completed': 'success',
};

const statusLabels: Record<MatchStatus, string> = {
  'not-started': 'Not Started',
  'in-progress': 'In Progress',
  'completed': 'Completed',
};

export function TournamentMatches({ tournamentId }: TournamentMatchesProps) {
  const [statusFilter, setStatusFilter] = useState<MatchStatus | 'all'>('all');
  const [roundFilter, setRoundFilter] = useState<number | 'all'>('all');

  const { data: matches = [], isLoading, error } = useTournamentMatches(tournamentId);

  // Get unique rounds for filter
  const availableRounds = useMemo(() => {
    const rounds = new Set(matches.map((match) => match.round));
    return Array.from(rounds).sort((a, b) => a - b);
  }, [matches]);

  // Filter matches based on selected filters
  const filteredMatches = useMemo(() => {
    return matches.filter((match) => {
      const statusMatch = statusFilter === 'all' || match.status === statusFilter;
      const roundMatch = roundFilter === 'all' || match.round === roundFilter;
      return statusMatch && roundMatch;
    });
  }, [matches, statusFilter, roundFilter]);

  const handleStatusFilterChange = (event: any) => {
    setStatusFilter(event.target.value);
  };

  const handleRoundFilterChange = (event: any) => {
    setRoundFilter(event.target.value);
  };

  const getMatchLabel = (match: Match) => {
    if (match.isThirdPlaceMatch) {
      return 'Third Place Match';
    }
    return `Round ${match.round} - Match ${match.matchNumber}`;
  };

  const getParticipantLabel = (participantId?: string) => {
    if (!participantId) return 'TBD';
    // In a real implementation, we'd fetch and display actual participant names
    return `Participant ${participantId.substring(0, 8)}`;
  };

  const getScoreDisplay = (match: Match) => {
    if (match.status === 'not-started') {
      return 'Not started';
    }
    if (match.participant1Score !== undefined && match.participant2Score !== undefined) {
      return `${match.participant1Score} - ${match.participant2Score}`;
    }
    return 'In progress';
  };

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">Failed to load matches. Please try again later.</Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Stack spacing={3}>
        {/* Header and filters */}
        <Box>
          <Typography variant="h5" gutterBottom>
            Matches ({matches.length})
          </Typography>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6} md={4}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={statusFilter}
                  label="Status"
                  onChange={handleStatusFilterChange}
                >
                  <MenuItem value="all">All Statuses</MenuItem>
                  <MenuItem value="not-started">Not Started</MenuItem>
                  <MenuItem value="in-progress">In Progress</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <FormControl fullWidth>
                <InputLabel>Round</InputLabel>
                <Select
                  value={roundFilter}
                  label="Round"
                  onChange={handleRoundFilterChange}
                >
                  <MenuItem value="all">All Rounds</MenuItem>
                  {availableRounds.map((round) => (
                    <MenuItem key={round} value={round}>
                      Round {round}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Box>

        {/* Matches list with virtualization for performance */}
        {filteredMatches.length > 0 ? (
          <Paper sx={{ borderRadius: '8px' }}>
            {/* Use virtualization for lists with more than 20 items */}
            {filteredMatches.length > 20 ? (
              <VirtualList
                height={600}
                rowCount={filteredMatches.length}
                rowHeight={140}
                style={{ width: '100%' }}
                rowComponent={({ index, style }: { index: number; style: React.CSSProperties }) => {
                  const match = filteredMatches[index];
                  return (
                    <ListItem
                      key={match.id}
                      style={style}
                      divider={index < filteredMatches.length - 1}
                      sx={{
                        '&:hover': {
                          bgcolor: 'action.hover',
                          cursor: 'pointer',
                        },
                      }}
                    >
                      <ListItemText
                        primary={
                          <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
                            <Typography variant="body1" fontWeight="medium">
                              {getMatchLabel(match)}
                            </Typography>
                            <Chip
                              label={statusLabels[match.status]}
                              size="small"
                              color={statusColors[match.status]}
                              sx={{ borderRadius: '8px' }}
                            />
                          </Stack>
                        }
                        secondary={
                          <Box sx={{ mt: 1 }}>
                            <Stack spacing={1}>
                              <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Typography variant="body2">
                                  {getParticipantLabel(match.participant1Id)}
                                </Typography>
                                <Typography variant="body2" fontWeight="bold">
                                  {match.participant1Score ?? '-'}
                                </Typography>
                              </Stack>
                              <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Typography variant="body2">
                                  {getParticipantLabel(match.participant2Id)}
                                </Typography>
                                <Typography variant="body2" fontWeight="bold">
                                  {match.participant2Score ?? '-'}
                                </Typography>
                              </Stack>
                              {match.winnerId && (
                                <Typography variant="caption" color="success.main" fontWeight="bold">
                                  Winner: {getParticipantLabel(match.winnerId)}
                                </Typography>
                              )}
                              {match.scheduledTime && (
                                <Typography variant="caption" color="text.secondary">
                                  Scheduled: {new Date(match.scheduledTime).toLocaleString()}
                                </Typography>
                              )}
                            </Stack>
                          </Box>
                        }
                      />
                    </ListItem>
                  );
                }}
              />
            ) : (
              <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                {filteredMatches.map((match, index) => (
                  <ListItem
                    key={match.id}
                    divider={index < filteredMatches.length - 1}
                    sx={{
                      '&:hover': {
                        bgcolor: 'action.hover',
                        cursor: 'pointer',
                      },
                    }}
                  >
                    <ListItemText
                      primary={
                        <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
                          <Typography variant="body1" fontWeight="medium">
                            {getMatchLabel(match)}
                          </Typography>
                          <Chip
                            label={statusLabels[match.status]}
                            size="small"
                            color={statusColors[match.status]}
                            sx={{ borderRadius: '8px' }}
                          />
                        </Stack>
                      }
                      secondary={
                        <Box sx={{ mt: 1 }}>
                          <Stack spacing={1}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Typography variant="body2">
                                {getParticipantLabel(match.participant1Id)}
                              </Typography>
                              <Typography variant="body2" fontWeight="bold">
                                {match.participant1Score ?? '-'}
                              </Typography>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Typography variant="body2">
                                {getParticipantLabel(match.participant2Id)}
                              </Typography>
                              <Typography variant="body2" fontWeight="bold">
                                {match.participant2Score ?? '-'}
                              </Typography>
                            </Stack>
                            {match.winnerId && (
                              <Typography variant="caption" color="success.main" fontWeight="bold">
                                Winner: {getParticipantLabel(match.winnerId)}
                              </Typography>
                            )}
                            {match.scheduledTime && (
                              <Typography variant="caption" color="text.secondary">
                                Scheduled: {new Date(match.scheduledTime).toLocaleString()}
                              </Typography>
                            )}
                          </Stack>
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </Box>
            )}
          </Paper>
        ) : (
          <Paper sx={{ p: 4, textAlign: 'center', borderRadius: '8px' }}>
            <Typography variant="body1" color="text.secondary">
              {matches.length === 0
                ? 'No matches have been created yet.'
                : 'No matches found matching your filters.'}
            </Typography>
          </Paper>
        )}
      </Stack>
    </Box>
  );
}
