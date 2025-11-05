/**
 * Tournament Unregister Confirmation Dialog Component
 * Requirements: 5.5
 */

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from '@mui/material';
import type { Tournament } from '@/types/tournament.types';

interface TournamentUnregisterDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  tournament: Tournament;
  isLoading?: boolean;
}

export function TournamentUnregisterDialog({
  isOpen,
  onClose,
  onConfirm,
  tournament,
  isLoading = false,
}: TournamentUnregisterDialogProps) {
  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      aria-labelledby="unregister-dialog-title"
    >
      <DialogTitle id="unregister-dialog-title">
        Unregister from Tournament
      </DialogTitle>
      <DialogContent>
        <Typography variant="body1">
          Are you sure you want to unregister from{' '}
          <strong>{tournament.name}</strong>?
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          This action cannot be undone. You will need to register again if you
          change your mind.
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={isLoading}>
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          color="error"
          disabled={isLoading}
        >
          {isLoading ? 'Unregistering...' : 'Unregister'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
