/**
 * Tournament participants tab component with searchable participant list
 * Requirements: 19.1, 16.2
 */

import { useState, useMemo } from 'react';
import { List as VirtualList } from 'react-window';
import {
  Box,
  TextField,
  InputAdornment,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Typography,
  Paper,
  Chip,
  Stack,
} from '@mui/material';
import { Search as SearchIcon, Person as PersonIcon, Group as GroupIcon } from '@mui/icons-material';
import type { Tournament, Participant } from '@/types/tournament.types';

interface TournamentParticipantsProps {
  tournament: Tournament;
}

const statusColors: Record<string, 'default' | 'primary' | 'success' | 'error' | 'warning'> = {
  registered: 'primary',
  active: 'success',
  eliminated: 'error',
  winner: 'warning',
};

export function TournamentParticipants({ tournament }: TournamentParticipantsProps) {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter participants based on search query
  const filteredParticipants = useMemo(() => {
    const participants = tournament.participants || [];
    if (!searchQuery.trim()) {
      return participants;
    }

    const query = searchQuery.toLowerCase();
    return participants.filter((participant) => {
      // For now, we're filtering by participant ID
      // In a real implementation, we'd fetch user/team names and filter by those
      const participantId = participant.userId || participant.teamId || '';
      return participantId.toLowerCase().includes(query);
    });
  }, [tournament.participants, searchQuery]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const getParticipantIcon = (participant: Participant) => {
    return participant.teamId ? <GroupIcon /> : <PersonIcon />;
  };

  const getParticipantLabel = (participant: Participant) => {
    // In a real implementation, we'd fetch and display actual user/team names
    if (participant.teamId) {
      return `Team ${participant.teamId.substring(0, 8)}`;
    }
    return `Player ${participant.userId?.substring(0, 8) || 'Unknown'}`;
  };

  return (
    <Box sx={{ p: 3 }}>
      <Stack spacing={3}>
        {/* Header with search */}
        <Box>
          <Typography variant="h5" gutterBottom>
            Participants ({tournament.participants?.length || 0} / {tournament.maxParticipants})
          </Typography>
          <TextField
            fullWidth
            placeholder="Search participants..."
            value={searchQuery}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ mt: 2 }}
          />
        </Box>

        {/* Participants list with virtualization for performance */}
        {filteredParticipants.length > 0 ? (
          <Paper sx={{ borderRadius: '8px' }}>
            {/* Use virtualization for lists with more than 20 items */}
            {filteredParticipants.length > 20 ? (
              <VirtualList
                height={600}
                rowCount={filteredParticipants.length}
                rowHeight={80}
                style={{ width: '100%' }}
                rowComponent={({ index, style }: { index: number; style: React.CSSProperties }) => {
                  const participant = filteredParticipants[index];
                  return (
                    <ListItem
                      key={participant.id}
                      style={style}
                      divider={index < filteredParticipants.length - 1}
                      sx={{
                        '&:hover': {
                          bgcolor: 'action.hover',
                        },
                      }}
                    >
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: 'primary.main' }}>
                          {getParticipantIcon(participant)}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Typography variant="body1">
                              {getParticipantLabel(participant)}
                            </Typography>
                            {participant.seed && (
                              <Chip
                                label={`Seed ${participant.seed}`}
                                size="small"
                                variant="outlined"
                              />
                            )}
                          </Stack>
                        }
                        secondary={
                          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                            <Chip
                              label={participant.status.charAt(0).toUpperCase() + participant.status.slice(1)}
                              size="small"
                              color={statusColors[participant.status] || 'default'}
                              sx={{ borderRadius: '8px' }}
                            />
                            {participant.status === 'winner' && (
                              <Typography variant="caption" color="warning.main" fontWeight="bold">
                                🏆 Champion
                              </Typography>
                            )}
                          </Stack>
                        }
                      />
                    </ListItem>
                  );
                }}
              />
            ) : (
              <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                {filteredParticipants.map((participant, index) => (
                  <ListItem
                    key={participant.id}
                    divider={index < filteredParticipants.length - 1}
                    sx={{
                      '&:hover': {
                        bgcolor: 'action.hover',
                      },
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'primary.main' }}>
                        {getParticipantIcon(participant)}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Typography variant="body1">
                            {getParticipantLabel(participant)}
                          </Typography>
                          {participant.seed && (
                            <Chip
                              label={`Seed ${participant.seed}`}
                              size="small"
                              variant="outlined"
                            />
                          )}
                        </Stack>
                      }
                      secondary={
                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                          <Chip
                            label={participant.status.charAt(0).toUpperCase() + participant.status.slice(1)}
                            size="small"
                            color={statusColors[participant.status] || 'default'}
                            sx={{ borderRadius: '8px' }}
                          />
                          {participant.status === 'winner' && (
                            <Typography variant="caption" color="warning.main" fontWeight="bold">
                              🏆 Champion
                            </Typography>
                          )}
                        </Stack>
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
              {searchQuery
                ? 'No participants found matching your search.'
                : 'No participants registered yet.'}
            </Typography>
          </Paper>
        )}
      </Stack>
    </Box>
  );
}
