/**
 * Tournament overview tab component displaying tournament information
 * Requirements: 18.1, 18.2
 */

import { Box, Typography, Grid, Paper, Stack, Divider } from '@mui/material';
import {
  CalendarToday as CalendarIcon,
  People as PeopleIcon,
  EmojiEvents as TrophyIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import type { Tournament } from '@/types/tournament.types';

interface TournamentOverviewProps {
  tournament: Tournament;
}

interface InfoItemProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}

function InfoItem({ icon, label, value }: InfoItemProps) {
  return (
    <Stack direction="row" spacing={1} alignItems="center">
      <Box sx={{ color: 'text.secondary' }}>{icon}</Box>
      <Box>
        <Typography variant="caption" color="text.secondary" display="block">
          {label}
        </Typography>
        <Typography variant="body1" fontWeight="medium">
          {value}
        </Typography>
      </Box>
    </Stack>
  );
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function formatDateTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function TournamentOverview({ tournament }: TournamentOverviewProps) {
  const participantCount = tournament.participants?.length || 0;
  const maxParticipants = tournament.maxParticipants;
  const participantLabel = tournament.isTeamGame ? 'Teams' : 'Players';

  return (
    <Box sx={{ p: 3 }}>
      <Grid container spacing={3}>
        {/* Description Section */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3, borderRadius: '8px' }}>
            <Stack spacing={2}>
              <Stack direction="row" spacing={1} alignItems="center">
                <InfoIcon color="primary" />
                <Typography variant="h6">About This Tournament</Typography>
              </Stack>
              <Divider />
              {tournament.description ? (
                <Typography variant="body1" color="text.secondary">
                  {tournament.description}
                </Typography>
              ) : (
                <Typography variant="body1" color="text.secondary" fontStyle="italic">
                  No description provided.
                </Typography>
              )}
            </Stack>
          </Paper>
        </Grid>

        {/* Tournament Details */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, borderRadius: '8px', height: '100%' }}>
            <Stack spacing={2}>
              <Typography variant="h6" gutterBottom>
                Tournament Details
              </Typography>
              <Divider />
              <Stack spacing={2}>
                <InfoItem
                  icon={<PeopleIcon />}
                  label={`${participantLabel} Registered`}
                  value={`${participantCount} / ${maxParticipants}`}
                />
                <InfoItem
                  icon={<TrophyIcon />}
                  label="Format"
                  value={
                    tournament.format
                      .split('-')
                      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                      .join(' ')
                  }
                />
                <InfoItem
                  icon={<InfoIcon />}
                  label="Seeding Method"
                  value={
                    tournament.seedingType.charAt(0).toUpperCase() +
                    tournament.seedingType.slice(1)
                  }
                />
                {tournament.hasThirdPlaceMatch && (
                  <Typography variant="body2" color="text.secondary">
                    • Includes third-place match
                  </Typography>
                )}
              </Stack>
            </Stack>
          </Paper>
        </Grid>

        {/* Important Dates */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, borderRadius: '8px', height: '100%' }}>
            <Stack spacing={2}>
              <Typography variant="h6" gutterBottom>
                Important Dates
              </Typography>
              <Divider />
              <Stack spacing={2}>
                <InfoItem
                  icon={<CalendarIcon />}
                  label="Registration Opens"
                  value={formatDate(tournament.registrationStartDate)}
                />
                <InfoItem
                  icon={<CalendarIcon />}
                  label="Registration Closes"
                  value={formatDate(tournament.registrationEndDate)}
                />
                <InfoItem
                  icon={<CalendarIcon />}
                  label="Tournament Starts"
                  value={tournament.startTime ? formatDate(tournament.startTime) : 'TBD'}
                />
                {tournament.endTime && (
                  <InfoItem
                    icon={<CalendarIcon />}
                    label="Tournament Ended"
                    value={formatDateTime(tournament.endTime)}
                  />
                )}
              </Stack>
            </Stack>
          </Paper>
        </Grid>

        {/* Status Information */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3, borderRadius: '8px' }}>
            <Stack spacing={2}>
              <Typography variant="h6" gutterBottom>
                Status Information
              </Typography>
              <Divider />
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <Typography variant="h4" color="primary" fontWeight="bold">
                      {(tournament.status || 'draft').charAt(0).toUpperCase() + (tournament.status || 'draft').slice(1)}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Current Status
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <Typography variant="h4" color="primary" fontWeight="bold">
                      {participantCount}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {participantLabel} Registered
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <Typography variant="h4" color="primary" fontWeight="bold">
                      {maxParticipants - participantCount}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Spots Remaining
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <Typography variant="h4" color="primary" fontWeight="bold">
                      {tournament.isTeamGame ? 'Team' : 'Individual'}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Participation Type
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
