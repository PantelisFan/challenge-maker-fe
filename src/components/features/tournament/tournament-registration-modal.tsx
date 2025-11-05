/**
 * Tournament Registration Modal Component
 * Requirements: 5.2, 5.3
 */

import { useState } from 'react';
import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  Typography,
  Alert,
  MenuItem,
  Select,
  InputLabel,
} from '@mui/material';
import { Modal } from '@/components/common/modal';
import type { Tournament } from '@/types/tournament.types';

export type RegistrationType = 'individual' | 'team';

interface TournamentRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  tournament: Tournament;
  onRegister: (type: RegistrationType, teamId?: string) => void;
  isLoading?: boolean;
  userTeams?: Array<{ id: string; name: string }>;
}

export function TournamentRegistrationModal({
  isOpen,
  onClose,
  tournament,
  onRegister,
  isLoading = false,
  userTeams = [],
}: TournamentRegistrationModalProps) {
  const [registrationType, setRegistrationType] = useState<RegistrationType>(
    tournament.isTeamGame ? 'team' : 'individual'
  );
  const [selectedTeamId, setSelectedTeamId] = useState<string>('');

  const handleRegistrationTypeChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const newType = event.target.value as RegistrationType;
    setRegistrationType(newType);
    if (newType === 'individual') {
      setSelectedTeamId('');
    }
  };

  const handleSubmit = () => {
    if (registrationType === 'team' && !selectedTeamId) {
      return; // Validation handled by disabled button
    }
    onRegister(registrationType, selectedTeamId || undefined);
  };

  const canRegisterAsIndividual = !tournament.isTeamGame;
  const canRegisterAsTeam = userTeams.length > 0;

  const isSubmitDisabled =
    isLoading ||
    (registrationType === 'team' && !selectedTeamId) ||
    (!canRegisterAsIndividual && registrationType === 'individual');

  const actions = (
    <>
      <Button onClick={onClose} disabled={isLoading}>
        Cancel
      </Button>
      <Button
        onClick={handleSubmit}
        variant="contained"
        disabled={isSubmitDisabled}
      >
        {isLoading ? 'Registering...' : 'Register'}
      </Button>
    </>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Register for Tournament"
      actions={actions}
      maxWidth="sm"
    >
      <Box sx={{ py: 2 }}>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Choose how you want to participate in <strong>{tournament.name}</strong>
        </Typography>

        {tournament.isTeamGame && (
          <Alert severity="info" sx={{ mb: 3 }}>
            This is a team-based tournament. You must register with a team.
          </Alert>
        )}

        {!canRegisterAsTeam && registrationType === 'team' && (
          <Alert severity="warning" sx={{ mb: 3 }}>
            You don't have any teams yet. Create a team first to register as a team.
          </Alert>
        )}

        <FormControl component="fieldset" fullWidth>
          <RadioGroup
            aria-label="registration type"
            name="registration-type"
            value={registrationType}
            onChange={handleRegistrationTypeChange}
          >
            <FormControlLabel
              value="individual"
              control={<Radio />}
              label="Register as Individual"
              disabled={!canRegisterAsIndividual || isLoading}
            />
            <FormControlLabel
              value="team"
              control={<Radio />}
              label="Register with Team"
              disabled={isLoading}
            />
          </RadioGroup>
        </FormControl>

        {registrationType === 'team' && (
          <Box sx={{ mt: 3 }}>
            <FormControl fullWidth>
              <InputLabel id="team-select-label">Select Team</InputLabel>
              <Select
                labelId="team-select-label"
                id="team-select"
                value={selectedTeamId}
                label="Select Team"
                onChange={(e) => setSelectedTeamId(e.target.value)}
                disabled={isLoading || userTeams.length === 0}
              >
                {userTeams.length === 0 ? (
                  <MenuItem value="" disabled>
                    No teams available
                  </MenuItem>
                ) : (
                  userTeams.map((team) => (
                    <MenuItem key={team.id} value={team.id}>
                      {team.name}
                    </MenuItem>
                  ))
                )}
              </Select>
            </FormControl>
          </Box>
        )}
      </Box>
    </Modal>
  );
}
