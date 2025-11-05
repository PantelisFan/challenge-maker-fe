/**
 * TeamCreatePage - Create new team with form integration
 * Requirements: 8.1, 8.2
 */

import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Paper,
  Button,

} from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { useCreateTeam } from '@/hooks/use-create-team';
import { TeamForm } from '@/components/features/team';
import { useToast } from '@/contexts/notification-context';
import type { TeamFormData } from '@/components/features/team/team-form';

/**
 * TeamCreatePage component with form integration
 * Requirements: 8.1, 8.2
 */
export function TeamCreatePage() {
  const navigate = useNavigate();
  const { showSuccess, showError } = useToast();
  const createTeamMutation = useCreateTeam();

  const handleBack = () => {
    navigate('/teams');
  };

  const handleSubmit = async (
    data: TeamFormData & { memberIds: string[]; adminIds: string[] }
  ) => {
    try {
      const team = await createTeamMutation.mutateAsync({
        teamName: data.teamName,
        description: data.description,
        memberIds: data.memberIds,
        adminIds: data.adminIds,
      });

      showSuccess('Team created successfully');
      navigate(`/teams/${team.id}`);
    } catch (error: any) {
      showError(error.response?.data?.message || 'Failed to create team');
      throw error;
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={handleBack}
        sx={{ mb: 3 }}
      >
        Back to Teams
      </Button>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 600 }}>
          Create New Team
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Create a team to participate in team-based tournaments. Add members and
          assign administrators to help manage the team.
        </Typography>
      </Paper>

      <TeamForm
        onSubmit={handleSubmit}
        isSubmitting={createTeamMutation.isPending}
      />
    </Container>
  );
}
