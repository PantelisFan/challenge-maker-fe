import { useState, useMemo } from 'react';
import { Box, Tabs, Tab, CircularProgress, Alert, Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { SkeletonDetail } from '@/components/common';
import { useTournament } from '@/hooks/use-tournament';
import { useTournamentActions } from '@/hooks/use-tournament-actions';
import { useRegisterTournament, useUnregisterTournament } from '@/hooks/use-tournament-registration';
import { useUserTeams } from '@/hooks/use-user-teams';
import { useDeleteTournament } from '@/hooks/use-delete-tournament';
import { useAuth } from '@/contexts/auth-context';
import { useToast } from '@/contexts/notification-context';
import { 
  TournamentHeader, 
  TournamentOverview, 
  TournamentParticipants, 
  TournamentMatches,
  TournamentRegistrationModal,
  TournamentUnregisterDialog,
  TournamentStats,
} from '@/components/features/tournament';
import type { RegistrationType } from '@/components/features/tournament/tournament-registration-modal';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel({ children, value, index }: TabPanelProps) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tournament-tabpanel-${index}`}
      aria-labelledby={`tournament-tab-${index}`}
    >
      {value === index && <Box>{children}</Box>}
    </div>
  );
}

export function TournamentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showSuccess, showError } = useToast();
  const [activeTab, setActiveTab] = useState(0);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [registerDialogOpen, setRegisterDialogOpen] = useState(false);
  const [unregisterDialogOpen, setUnregisterDialogOpen] = useState(false);

  const { data: tournament, isLoading, error } = useTournament(id || '');
  const { startTournament, endTournament } = useTournamentActions(id || '');
  
  // Only fetch user teams when registration modal is open and tournament is team-based
  const shouldFetchTeams = registerDialogOpen && tournament?.isTeamGame;
  const { data: userTeams = [] } = useUserTeams({ enabled: Boolean(shouldFetchTeams) });
  
  const registerTournament = useRegisterTournament({
    onSuccess: () => {
      showSuccess('Successfully registered for tournament!');
      setRegisterDialogOpen(false);
    },
    onError: () => {
      showError('Failed to register. Please try again.');
    },
  });
  
  const unregisterTournament = useUnregisterTournament({
    onSuccess: () => {
      showSuccess('Successfully unregistered from tournament!');
      setUnregisterDialogOpen(false);
    },
    onError: () => {
      showError('Failed to unregister. Please try again.');
    },
  });
  
  const deleteTournament = useDeleteTournament();

  // Check if current user is admin or tournament creator
  const isAdmin = useMemo(() => {
    if (!user || !tournament) return false;
    return user.role === 'admin' || user.id === tournament.createdBy;
  }, [user, tournament]);

  // Check if current user is registered
  const isRegistered = useMemo(() => {
    if (!user || !tournament || !tournament.participants) return false;
    return tournament.participants.some(
      (participant) => participant.userId === user.id
    );
  }, [user, tournament]);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const handleEdit = () => {
    navigate(`/tournament/${id}/edit`);
  };

  const handleStart = async () => {
    try {
      await startTournament.mutateAsync();
      showSuccess('Tournament started successfully!');
    } catch (error) {
      showError('Failed to start tournament. Please try again.');
    }
  };

  const handleEnd = async () => {
    try {
      await endTournament.mutateAsync();
      showSuccess('Tournament ended successfully!');
    } catch (error) {
      showError('Failed to end tournament. Please try again.');
    }
  };

  const handleDeleteClick = () => {
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteTournament.mutateAsync(id || '');
      showSuccess('Tournament deleted successfully!');
      navigate('/tournaments');
    } catch (error) {
      showError('Failed to delete tournament. Please try again.');
    } finally {
      setDeleteDialogOpen(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
  };

  const handleRegisterClick = () => {
    setRegisterDialogOpen(true);
  };

  const handleRegister = (_type: RegistrationType, teamId?: string) => {
    if (!id) return;
    registerTournament.mutate({ tournamentId: id, teamId });
  };

  const handleUnregisterClick = () => {
    setUnregisterDialogOpen(true);
  };

  const handleUnregisterConfirm = () => {
    if (!id) return;
    unregisterTournament.mutate(id);
  };

  if (isLoading) {
    return <SkeletonDetail variant="tournament" />;
  }

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">
          Failed to load tournament details. Please try again later.
        </Alert>
      </Box>
    );
  }

  if (!tournament) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="warning">Tournament not found.</Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%' }}>
      {/* Tournament Header */}
      <TournamentHeader
        tournament={tournament}
        isAdmin={isAdmin}
        onEdit={handleEdit}
        onStart={handleStart}
        onEnd={handleEnd}
        onDelete={handleDeleteClick}
        onRegister={handleRegisterClick}
        onUnregister={handleUnregisterClick}
        isRegistered={isRegistered}
        isStarting={startTournament.isPending}
        isEnding={endTournament.isPending}
        isDeleting={deleteTournament.isPending}
        isRegistering={registerTournament.isPending}
        isUnregistering={unregisterTournament.isPending}
      />

      {/* Tab Navigation */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          aria-label="tournament detail tabs"
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label="Overview" id="tournament-tab-0" aria-controls="tournament-tabpanel-0" />
          <Tab label="Bracket" id="tournament-tab-1" aria-controls="tournament-tabpanel-1" />
          <Tab label="Participants" id="tournament-tab-2" aria-controls="tournament-tabpanel-2" />
          <Tab label="Matches" id="tournament-tab-3" aria-controls="tournament-tabpanel-3" />
          <Tab label="Stats" id="tournament-tab-4" aria-controls="tournament-tabpanel-4" />
        </Tabs>
      </Box>

      {/* Tab Panels */}
      <TabPanel value={activeTab} index={0}>
        <TournamentOverview tournament={tournament} />
      </TabPanel>

      <TabPanel value={activeTab} index={1}>
        <Box sx={{ p: 3 }}>Bracket visualization - To be implemented in task 17</Box>
      </TabPanel>

      <TabPanel value={activeTab} index={2}>
        <TournamentParticipants tournament={tournament} />
      </TabPanel>

      <TabPanel value={activeTab} index={3}>
        <TournamentMatches tournamentId={id || ''} />
      </TabPanel>

      <TabPanel value={activeTab} index={4}>
        <TournamentStats tournament={tournament} />
      </TabPanel>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={handleDeleteCancel}>
        <DialogTitle>Delete Tournament</DialogTitle>
        <DialogContent>
          Are you sure you want to delete this tournament? This action cannot be undone.
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Registration Modal */}
      {tournament && (
        <TournamentRegistrationModal
          isOpen={registerDialogOpen}
          onClose={() => setRegisterDialogOpen(false)}
          tournament={tournament}
          onRegister={handleRegister}
          isLoading={registerTournament.isPending}
          userTeams={userTeams.map((team) => ({ id: team.id, name: team.teamName }))}
        />
      )}

      {/* Unregister Confirmation Dialog */}
      {tournament && (
        <TournamentUnregisterDialog
          isOpen={unregisterDialogOpen}
          onClose={() => setUnregisterDialogOpen(false)}
          onConfirm={handleUnregisterConfirm}
          tournament={tournament}
          isLoading={unregisterTournament.isPending}
        />
      )}
    </Box>
  );
}
