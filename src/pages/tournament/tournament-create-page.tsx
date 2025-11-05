import { useNavigate } from 'react-router-dom';
import { Box, Typography, Container } from '@mui/material';

import { TournamentForm } from '@/components/features/tournament';
import { useCreateTournament } from '@/hooks/use-create-tournament';
import { useToast } from '@/contexts/notification-context';
import { tournamentApi } from '@/services/api/tournament.api';
import { retryUntil } from '@/utils/retry';
import type { CreateTournamentDto, TournamentFormData } from '@/types';

export function TournamentCreatePage() {
  const navigate = useNavigate();
  const { mutate: createTournament, isPending } = useCreateTournament();
  const { showSuccess, showError } = useToast();

  const handleSubmit = (data: TournamentFormData) => {
    // Convert form data to DTO format (Date to ISO string)
    const tournamentDto: CreateTournamentDto = {
      name: data.name,
      description: data.description,
      format: data.format,
      maxParticipants: data.maxParticipants,
      isTeamGame: data.isTeamGame,
      hasThirdPlaceMatch: data.hasThirdPlaceMatch,
      seedingType: data.seedingType,
      registrationStartDate: data.registrationStartDate.toISOString(),
      registrationEndDate: data.registrationEndDate.toISOString(),
      startTime: data.startTime.toISOString(),
    };

    console.log('Creating tournament with data:', tournamentDto);

    createTournament(tournamentDto, {
      onSuccess: async (tournamentId) => {
        console.log('Tournament created with ID:', tournamentId);
        
        if (!tournamentId) {
          console.error('No tournament ID returned');
          showError('Tournament created but ID is missing.');
          navigate('/tournaments');
          return;
        }

        // Wait and verify the tournament exists before navigating
        try {
          console.log('Verifying tournament exists...');
          
          await retryUntil(
            async () => {
              try {
                const tournament = await tournamentApi.getById(tournamentId);
                console.log('Tournament verified:', tournament);
                return tournament;
              } catch (error) {
                console.log('Tournament not yet available, retrying...');
                throw error;
              }
            },
            (tournament) => !!tournament && !!tournament.id,
            {
              maxRetries: 5,
              baseDelay: 500, // 0.5 seconds exponential backoff
            }
          );

          showSuccess('Tournament created successfully!');
          navigate(`/tournaments/${tournamentId}`);
        } catch (error) {
          console.error('Error verifying tournament:', error);
          showError('Tournament created but unable to load details.');
          navigate('/tournaments');
        }
      },
      onError: (error) => {
        console.error('Tournament creation error:', error);
        const errorMessage = error instanceof Error 
          ? error.message 
          : typeof error === 'object' && error !== null && 'message' in error
          ? String((error as { message: unknown }).message)
          : 'Failed to create tournament. Please try again.';
        
        showError(errorMessage);
      },
    });
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4 }}>
          Create Tournament
        </Typography>
        <TournamentForm onSubmit={handleSubmit} isSubmitting={isPending} />
      </Box>
    </Container>
  );
}
