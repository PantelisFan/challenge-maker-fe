/**
 * Tournament header component with name, format badge, status indicator, and action buttons
 * Requirements: 3.4, 20.2
 */

import { Box, Typography, Chip, Stack, Button } from '@mui/material';
import { Edit as EditIcon, PlayArrow as StartIcon, Stop as EndIcon, Delete as DeleteIcon } from '@mui/icons-material';
import type { Tournament } from '@/types/tournament.types';

interface TournamentHeaderProps {
  tournament: Tournament;
  isAdmin: boolean;
  onEdit?: () => void;
  onStart?: () => void;
  onEnd?: () => void;
  onDelete?: () => void;
  onRegister?: () => void;
  onUnregister?: () => void;
  isRegistered: boolean;
  isStarting?: boolean;
  isEnding?: boolean;
  isDeleting?: boolean;
  isRegistering?: boolean;
  isUnregistering?: boolean;
}

const formatLabels: Record<string, string> = {
  'single-elimination': 'Single Elimination',
  'double-elimination': 'Double Elimination',
  'round-robin': 'Round Robin',
  'swiss': 'Swiss',
};

const statusColors: Record<string, 'default' | 'primary' | 'success' | 'error' | 'warning'> = {
  draft: 'default',
  open: 'primary',
  active: 'success',
  completed: 'success',
  cancelled: 'error',
};

export function TournamentHeader({
  tournament,
  isAdmin,
  onEdit,
  onStart,
  onEnd,
  onDelete,
  onRegister,
  onUnregister,
  isRegistered,
  isStarting = false,
  isEnding = false,
  isDeleting = false,
  isRegistering = false,
  isUnregistering = false,
}: TournamentHeaderProps) {
  const formatLabel = formatLabels[tournament.format] || tournament.format;
  const status = tournament.status || 'draft';
  const statusColor = statusColors[status] || 'default';

  return (
    <Box sx={{ p: 3, borderBottom: 1, borderColor: 'divider' }}>
      <Stack spacing={2}>
        {/* Tournament name and badges */}
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            {tournament.name}
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
            <Chip
              label={formatLabel}
              color="info"
              size="small"
              sx={{ borderRadius: '8px' }}
            />
            <Chip
              label={status.charAt(0).toUpperCase() + status.slice(1)}
              color={statusColor}
              size="small"
              sx={{ borderRadius: '8px' }}
            />
            {tournament.isTeamGame && (
              <Chip
                label="Team-Based"
                variant="outlined"
                size="small"
                sx={{ borderRadius: '8px' }}
              />
            )}
          </Stack>
        </Box>

        {/* Action buttons */}
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {/* Registration buttons for non-admin users */}
          {!isAdmin && tournament.status === 'open' && (
            <>
              {isRegistered ? (
                <Button
                  variant="outlined"
                  color="error"
                  onClick={onUnregister}
                  disabled={isUnregistering}
                >
                  {isUnregistering ? 'Unregistering...' : 'Unregister'}
                </Button>
              ) : (
                <Button
                  variant="contained"
                  color="primary"
                  onClick={onRegister}
                  disabled={isRegistering}
                >
                  {isRegistering ? 'Registering...' : 'Register'}
                </Button>
              )}
            </>
          )}

          {/* Admin controls */}
          {isAdmin && (
            <>
              {tournament.status === 'draft' || tournament.status === 'open' ? (
                <Button
                  variant="outlined"
                  startIcon={<EditIcon />}
                  onClick={onEdit}
                >
                  Edit
                </Button>
              ) : null}

              {tournament.status === 'open' && (
                <Button
                  variant="contained"
                  color="success"
                  startIcon={<StartIcon />}
                  onClick={onStart}
                  disabled={isStarting}
                >
                  {isStarting ? 'Starting...' : 'Start Tournament'}
                </Button>
              )}

              {tournament.status === 'active' && (
                <Button
                  variant="contained"
                  color="warning"
                  startIcon={<EndIcon />}
                  onClick={onEnd}
                  disabled={isEnding}
                >
                  {isEnding ? 'Ending...' : 'End Tournament'}
                </Button>
              )}

              {(tournament.status === 'draft' || tournament.status === 'cancelled') && (
                <Button
                  variant="outlined"
                  color="error"
                  startIcon={<DeleteIcon />}
                  onClick={onDelete}
                  disabled={isDeleting}
                >
                  {isDeleting ? 'Deleting...' : 'Delete'}
                </Button>
              )}
            </>
          )}
        </Stack>
      </Stack>
    </Box>
  );
}
