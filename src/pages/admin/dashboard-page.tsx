/**
 * DashboardPage component - User dashboard with tournament sections
 * Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 16.5
 */

import { useMemo, useCallback } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Stack,
  Button,
  Divider,
  Skeleton,
  Alert,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from '@mui/material';
import {
  Add as AddIcon,
  EmojiEvents as TrophyIcon,
  Groups as GroupsIcon,
  Search as SearchIcon,
  SportsEsports as MatchIcon,
  TrendingUp as WinRateIcon,
  FiberManualRecord as DotIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useMyTournaments } from '@/hooks/use-my-tournaments';
import type { TournamentSummary, TournamentStatus } from '@/types/tournament.types';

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

export function DashboardPage() {
  const navigate = useNavigate();
  const { data: tournaments = [], isLoading, error } = useMyTournaments();

  // Categorize tournaments by status, calculate statistics, and generate activity feed
  const { activeTournaments, upcomingTournaments, completedTournaments, stats, recentActivity } =
    useMemo(() => {
      const active: TournamentSummary[] = [];
      const upcoming: TournamentSummary[] = [];
      const completed: TournamentSummary[] = [];

      tournaments.forEach((tournament) => {
        const status = deriveTournamentStatus(tournament);

        if (status === 'active') {
          active.push(tournament);
        } else if (status === 'open' || status === 'draft') {
          upcoming.push(tournament);
        } else if (status === 'completed') {
          completed.push(tournament);
        }
      });

      // Calculate statistics
      // Note: These are placeholder calculations since we don't have match data
      // In a real implementation, we would fetch user's match history
      const tournamentsPlayed = completed.length;
      const matchesWon = 0; // Would need match data
      const totalMatches = 0; // Would need match data
      const winRate = totalMatches > 0 ? (matchesWon / totalMatches) * 100 : 0;

      // Generate recent activity feed from tournaments
      const activity = [...tournaments]
        .sort((a, b) => {
          const dateA = new Date(a.startTime || a.registrationStartDate || 0);
          const dateB = new Date(b.startTime || b.registrationStartDate || 0);
          return dateB.getTime() - dateA.getTime();
        })
        .slice(0, 5)
        .map((tournament) => {
          const status = deriveTournamentStatus(tournament);
          let message = '';
          let color: 'primary' | 'success' | 'info' | 'default' = 'default';

          if (status === 'active') {
            message = `Tournament "${tournament.name}" is now active`;
            color = 'primary';
          } else if (status === 'completed') {
            message = `Tournament "${tournament.name}" has completed`;
            color = 'success';
          } else if (status === 'open') {
            message = `Tournament "${tournament.name}" is open for registration`;
            color = 'info';
          } else {
            message = `Tournament "${tournament.name}" created`;
            color = 'default';
          }

          return {
            id: tournament.id,
            message,
            color,
            timestamp: tournament.startTime || tournament.registrationStartDate,
          };
        });

      return {
        activeTournaments: active,
        upcomingTournaments: upcoming,
        completedTournaments: completed,
        stats: {
          tournamentsPlayed,
          matchesWon,
          winRate,
        },
        recentActivity: activity,
      };
    }, [tournaments]);

  // Memoize event handlers to prevent unnecessary re-renders
  // Requirements: 16.5
  const handleTournamentClick = useCallback((tournament: TournamentSummary) => {
    navigate(`/tournaments/${tournament.id}`);
  }, [navigate]);

  const handleCreateTournament = useCallback(() => {
    navigate('/tournaments/create');
  }, [navigate]);

  const handleCreateTeam = useCallback(() => {
    navigate('/teams/create');
  }, [navigate]);

  const handleBrowseTournaments = useCallback(() => {
    navigate('/tournaments');
  }, [navigate]);

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">
          Failed to load dashboard data. Please try again later.
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
          Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back! Here's an overview of your tournaments.
        </Typography>
      </Box>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <TrophyIcon sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
                  Tournaments Played
                </Typography>
              </Box>
              {isLoading ? (
                <Skeleton variant="text" width={60} height={48} />
              ) : (
                <Typography variant="h3" component="div" sx={{ fontWeight: 700 }}>
                  {stats.tournamentsPlayed}
                </Typography>
              )}
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Completed tournaments
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <MatchIcon sx={{ mr: 1, color: 'success.main' }} />
                <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
                  Matches Won
                </Typography>
              </Box>
              {isLoading ? (
                <Skeleton variant="text" width={60} height={48} />
              ) : (
                <Typography variant="h3" component="div" sx={{ fontWeight: 700 }}>
                  {stats.matchesWon}
                </Typography>
              )}
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Total victories
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <WinRateIcon sx={{ mr: 1, color: 'info.main' }} />
                <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
                  Win Rate
                </Typography>
              </Box>
              {isLoading ? (
                <Skeleton variant="text" width={60} height={48} />
              ) : (
                <Typography variant="h3" component="div" sx={{ fontWeight: 700 }}>
                  {stats.winRate.toFixed(0)}%
                </Typography>
              )}
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Overall performance
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Quick Actions and Recent Activity */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Quick Actions
            </Typography>
            <Stack spacing={2} sx={{ mt: 2 }}>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleCreateTournament}
                fullWidth
                sx={{ py: 1.5 }}
              >
                Create Tournament
              </Button>
              <Button
                variant="outlined"
                startIcon={<GroupsIcon />}
                onClick={handleCreateTeam}
                fullWidth
                sx={{ py: 1.5 }}
              >
                Create Team
              </Button>
              <Button
                variant="outlined"
                startIcon={<SearchIcon />}
                onClick={handleBrowseTournaments}
                fullWidth
                sx={{ py: 1.5 }}
              >
                Browse Tournaments
              </Button>
            </Stack>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Recent Activity
            </Typography>
            {isLoading ? (
              <Stack spacing={2} sx={{ mt: 2 }}>
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} variant="text" height={40} />
                ))}
              </Stack>
            ) : recentActivity.length > 0 ? (
              <Stack spacing={2} sx={{ mt: 2 }}>
                {recentActivity.map((activity) => (
                  <Box
                    key={activity.id}
                    sx={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 1.5,
                    }}
                  >
                    <DotIcon
                      sx={{
                        fontSize: 12,
                        mt: 0.5,
                        color: `${activity.color}.main`,
                      }}
                    />
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2">{activity.message}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {activity.timestamp
                          ? new Date(activity.timestamp).toLocaleDateString()
                          : 'Recently'}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Stack>
            ) : (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                No recent activity
              </Typography>
            )}
          </Paper>
        </Grid>
      </Grid>

      {/* Active Tournaments Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <TrophyIcon sx={{ mr: 1, color: 'primary.main' }} />
          <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
            Active Tournaments
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ ml: 2, alignSelf: 'flex-end', mb: 0.5 }}
          >
            ({activeTournaments.length})
          </Typography>
        </Box>
        <Divider sx={{ mb: 3 }} />

        {isLoading ? (
          <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 1 }} />
        ) : activeTournaments.length > 0 ? (
          <TableContainer component={Paper} sx={{ maxHeight: 400, overflow: 'auto' }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>Tournament Name</TableCell>
                  <TableCell>Format</TableCell>
                  <TableCell>Participants</TableCell>
                  <TableCell>Start Date</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {activeTournaments.map((tournament) => (
                  <TableRow
                    key={tournament.id}
                    hover
                    onClick={() => handleTournamentClick(tournament)}
                    sx={{ cursor: 'pointer' }}
                  >
                    <TableCell>{tournament.name}</TableCell>
                    <TableCell>
                      <Chip
                        label={tournament.format.replace('-', ' ')}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      {tournament.participantCount} / {tournament.maxParticipants}
                    </TableCell>
                    <TableCell>
                      {tournament.startTime
                        ? new Date(tournament.startTime).toLocaleDateString()
                        : 'TBD'}
                    </TableCell>
                    <TableCell>
                      <Chip label="Active" size="small" color="primary" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Paper sx={{ p: 4, textAlign: 'center', bgcolor: 'grey.50' }}>
            <Typography variant="body1" color="text.secondary">
              No active tournaments. Create one to get started!
            </Typography>
          </Paper>
        )}
      </Box>

      {/* Upcoming Tournaments Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
            Upcoming Tournaments
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ ml: 2, alignSelf: 'flex-end', mb: 0.5 }}
          >
            ({upcomingTournaments.length})
          </Typography>
        </Box>
        <Divider sx={{ mb: 3 }} />

        {isLoading ? (
          <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 1 }} />
        ) : upcomingTournaments.length > 0 ? (
          <TableContainer component={Paper} sx={{ maxHeight: 400, overflow: 'auto' }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>Tournament Name</TableCell>
                  <TableCell>Format</TableCell>
                  <TableCell>Participants</TableCell>
                  <TableCell>Start Date</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {upcomingTournaments.map((tournament) => (
                  <TableRow
                    key={tournament.id}
                    hover
                    onClick={() => handleTournamentClick(tournament)}
                    sx={{ cursor: 'pointer' }}
                  >
                    <TableCell>{tournament.name}</TableCell>
                    <TableCell>
                      <Chip
                        label={tournament.format.replace('-', ' ')}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      {tournament.participantCount} / {tournament.maxParticipants}
                    </TableCell>
                    <TableCell>
                      {tournament.startTime
                        ? new Date(tournament.startTime).toLocaleDateString()
                        : 'TBD'}
                    </TableCell>
                    <TableCell>
                      <Chip label="Open" size="small" color="info" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Paper sx={{ p: 4, textAlign: 'center', bgcolor: 'grey.50' }}>
            <Typography variant="body1" color="text.secondary">
              No upcoming tournaments.
            </Typography>
          </Paper>
        )}
      </Box>

      {/* Completed Tournaments Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
            Completed Tournaments
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ ml: 2, alignSelf: 'flex-end', mb: 0.5 }}
          >
            ({completedTournaments.length})
          </Typography>
        </Box>
        <Divider sx={{ mb: 3 }} />

        {isLoading ? (
          <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 1 }} />
        ) : completedTournaments.length > 0 ? (
          <TableContainer component={Paper} sx={{ maxHeight: 400, overflow: 'auto' }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>Tournament Name</TableCell>
                  <TableCell>Format</TableCell>
                  <TableCell>Participants</TableCell>
                  <TableCell>End Date</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {completedTournaments.map((tournament) => (
                  <TableRow
                    key={tournament.id}
                    hover
                    onClick={() => handleTournamentClick(tournament)}
                    sx={{ cursor: 'pointer' }}
                  >
                    <TableCell>{tournament.name}</TableCell>
                    <TableCell>
                      <Chip
                        label={tournament.format.replace('-', ' ')}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      {tournament.participantCount} / {tournament.maxParticipants}
                    </TableCell>
                    <TableCell>
                      {tournament.endTime
                        ? new Date(tournament.endTime).toLocaleDateString()
                        : 'N/A'}
                    </TableCell>
                    <TableCell>
                      <Chip label="Completed" size="small" color="success" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Paper sx={{ p: 4, textAlign: 'center', bgcolor: 'grey.50' }}>
            <Typography variant="body1" color="text.secondary">
              No completed tournaments yet.
            </Typography>
          </Paper>
        )}
      </Box>
    </Container>
  );
}
