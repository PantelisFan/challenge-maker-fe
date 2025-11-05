/**
 * Tournament statistics component displaying completion metrics and winner
 * Requirements: 18.1, 18.2, 18.3, 18.4, 18.5
 */

import { Box, Typography, Grid, Paper, Stack, LinearProgress, Chip } from '@mui/material';
import {
  EmojiEvents as TrophyIcon,
  CheckCircle as CompletedIcon,
  Schedule as InProgressIcon,
  PendingActions as PendingIcon,
  People as ParticipantsIcon,
} from '@mui/icons-material';
import { useTournamentMatches } from '@/hooks/use-tournament-matches';
import type { Tournament } from '@/types/tournament.types';
import type { Match } from '@/types/match.types';

interface TournamentStatsProps {
  tournament: Tournament;
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  color?: string;
}

function StatCard({ icon, label, value, color = 'primary' }: StatCardProps) {
  return (
    <Paper
      sx={{
        p: 3,
        borderRadius: '8px',
        textAlign: 'center',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
        },
      }}
    >
      <Stack spacing={1} alignItems="center">
        <Box sx={{ color: `${color}.main`, fontSize: '2.5rem' }}>{icon}</Box>
        <Typography variant="h4" fontWeight="bold" color={color}>
          {value}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
      </Stack>
    </Paper>
  );
}

function calculateStats(matches: Match[]) {
  const total = matches.length;
  const completed = matches.filter((m) => m.status === 'completed').length;
  const inProgress = matches.filter((m) => m.status === 'in-progress').length;
  const remaining = matches.filter((m) => m.status === 'not-started').length;
  const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return {
    total,
    completed,
    inProgress,
    remaining,
    completionPercentage,
  };
}

function findWinner(tournament: Tournament, matches: Match[]): string | null {
  // Tournament must be completed
  if (tournament.status !== 'completed') {
    return null;
  }

  // Find the final match (highest round number, not third-place match)
  const finalMatch = matches
    .filter((m) => !m.isThirdPlaceMatch && m.status === 'completed')
    .sort((a, b) => b.round - a.round)[0];

  if (!finalMatch?.winnerId) {
    return null;
  }

  // Find the winner participant
  const winner = tournament.participants?.find((p) => p.id === finalMatch.winnerId);
  
  if (!winner) {
    return null;
  }

  // Return winner name (would need to fetch user/team data in real implementation)
  return winner.userId || winner.teamId || 'Winner';
}

export function TournamentStats({ tournament }: TournamentStatsProps) {
  // Fetch tournament matches with automatic refetch
  const { data: matches = [], isLoading } = useTournamentMatches(tournament.id, {
    enabled: !!tournament.id,
  });

  const stats = calculateStats(matches);
  const winner = findWinner(tournament, matches);
  const participantCount = tournament.participants?.length || 0;

  if (isLoading) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography>Loading statistics...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Stack spacing={3}>
        {/* Winner Display - Requirement 18.3 */}
        {winner && (
          <Paper
            sx={{
              p: 4,
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
              textAlign: 'center',
              boxShadow: 4,
            }}
          >
            <Stack spacing={2} alignItems="center">
              <TrophyIcon sx={{ fontSize: '4rem', color: '#fff' }} />
              <Typography variant="h4" fontWeight="bold" color="#fff">
                Tournament Winner
              </Typography>
              <Chip
                label={winner}
                sx={{
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  py: 3,
                  px: 2,
                  bgcolor: 'rgba(255, 255, 255, 0.9)',
                  color: '#FFA500',
                }}
              />
            </Stack>
          </Paper>
        )}

        {/* Completion Progress Bar - Requirements 18.1, 18.4 */}
        <Paper sx={{ p: 3, borderRadius: '8px' }}>
          <Stack spacing={2}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h6">Tournament Progress</Typography>
              <Typography variant="h5" fontWeight="bold" color="primary">
                {stats.completionPercentage}%
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={stats.completionPercentage}
              sx={{
                height: 12,
                borderRadius: '8px',
                bgcolor: 'grey.200',
                '& .MuiLinearProgress-bar': {
                  borderRadius: '8px',
                  background: 'linear-gradient(90deg, #4caf50 0%, #81c784 100%)',
                },
              }}
            />
            <Typography variant="body2" color="text.secondary" textAlign="center">
              {stats.completed} of {stats.total} matches completed
            </Typography>
          </Stack>
        </Paper>

        {/* Statistics Cards - Requirement 18.2 */}
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              icon={<ParticipantsIcon />}
              label="Total Participants"
              value={participantCount}
              color="primary"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              icon={<CompletedIcon />}
              label="Matches Completed"
              value={stats.completed}
              color="success"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              icon={<InProgressIcon />}
              label="Matches In Progress"
              value={stats.inProgress}
              color="info"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              icon={<PendingIcon />}
              label="Matches Remaining"
              value={stats.remaining}
              color="warning"
            />
          </Grid>
        </Grid>

        {/* Additional Statistics */}
        <Paper sx={{ p: 3, borderRadius: '8px' }}>
          <Stack spacing={2}>
            <Typography variant="h6">Match Breakdown</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <Box sx={{ textAlign: 'center', p: 2 }}>
                  <Typography variant="h4" color="text.primary" fontWeight="bold">
                    {stats.total}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Total Matches
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Box sx={{ textAlign: 'center', p: 2 }}>
                  <Typography variant="h4" color="success.main" fontWeight="bold">
                    {stats.completionPercentage}%
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Completion Rate
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Box sx={{ textAlign: 'center', p: 2 }}>
                  <Typography variant="h4" color="info.main" fontWeight="bold">
                    {tournament.rounds || 0}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Total Rounds
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Stack>
        </Paper>
      </Stack>
    </Box>
  );
}
