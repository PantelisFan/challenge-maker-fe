/**
 * TeamDetailPage - Display team roster, statistics, and admin controls
 * Requirements: 8.3, 8.4
 */

import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Paper,
  Avatar,
  Button,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Divider,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,

  ArrowBack as ArrowBackIcon,
  AdminPanelSettings as AdminIcon,
  EmojiEvents as TrophyIcon,
  Groups as GroupsIcon,
} from '@mui/icons-material';
import { useTeam } from '@/hooks/use-team';
import { useDeleteTeam } from '@/hooks/use-delete-team';
import { useAuth } from '@/contexts/auth-context';
import { LoadingSpinner, SkeletonDetail } from '@/components/common';
import { useToast } from '@/contexts/notification-context';
import { useTeamMembersDetails } from '@/hooks/use-team-members-details';
import { TeamMemberManager } from '@/components/features/team/team-member-manager';

/**
 * TeamDetailPage component displaying roster, statistics, and admin controls
 * Requirements: 8.3, 8.4
 */
export function TeamDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showSuccess, showError } = useToast();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const { data: team, isLoading: teamLoading, error: teamError } = useTeam(id!);
  const { members, isLoading: membersLoading, error: membersError } = useTeamMembersDetails(
    team?.memberIds || [],
    team?.adminIds || [],
    !!team
  );
  const deleteTeamMutation = useDeleteTeam();

  const isLoading = teamLoading || membersLoading;
  const error = teamError || membersError;

  // Check if current user is team admin or owner
  const isTeamAdmin = team?.adminIds.includes(user?.id || '') || team?.ownerId === user?.id;

  const handleBack = () => {
    navigate('/teams');
  };

  const handleEdit = () => {
    navigate(`/teams/${id}/edit`);
  };



  const handleDeleteClick = () => {
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!id) return;

    try {
      await deleteTeamMutation.mutateAsync(id);
      showSuccess('Team deleted successfully');
      navigate('/teams');
    } catch (error) {
      showError('Failed to delete team');
    } finally {
      setDeleteDialogOpen(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
  };

  if (isLoading) {
    return <SkeletonDetail variant="team" />;
  }

  if (error || !team) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">
          Failed to load team details. Please try again later.
        </Alert>
      </Container>
    );
  }

  const adminMembers = members.filter((m) => m.role === 'admin');
  const regularMembers = members.filter((m) => m.role === 'member');

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={handleBack}
        sx={{ mb: 3 }}
      >
        Back to Teams
      </Button>

      {/* Team Header */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3 }}>
          <Avatar
            alt={`${team.teamName} avatar`}
            sx={{
              width: 100,
              height: 100,
              bgcolor: 'primary.main',
              fontSize: '2.5rem',
            }}
          >
            {team.teamName.charAt(0).toUpperCase()}
          </Avatar>

          <Box sx={{ flexGrow: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
              <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
                {team.teamName}
              </Typography>
              <Chip
                icon={<GroupsIcon />}
                label={`${team.memberIds.length} ${team.memberIds.length === 1 ? 'member' : 'members'}`}
                color="primary"
              />
            </Box>

            {team.description && (
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                {team.description}
              </Typography>
            )}

            <Typography variant="caption" color="text.secondary">
              Created {new Date(team.createdAt).toLocaleDateString()}
            </Typography>
          </Box>

          {isTeamAdmin && (
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton
                color="primary"
                onClick={handleEdit}
                aria-label="Edit team"
              >
                <EditIcon />
              </IconButton>
              <IconButton
                color="error"
                onClick={handleDeleteClick}
                aria-label="Delete team"
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          )}
        </Box>
      </Paper>

      <Grid container spacing={3}>
        {/* Statistics */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <TrophyIcon sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6">Statistics</Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Total Members
                  </Typography>
                  <Typography variant="h4">{members.length}</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Administrators
                  </Typography>
                  <Typography variant="h4">{adminMembers.length}</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Tournaments Played
                  </Typography>
                  <Typography variant="h4">0</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Team Roster */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper sx={{ p: 3 }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 2,
              }}
            >
              <Typography variant="h6">Team Roster</Typography>
              {isTeamAdmin && (
                <TeamMemberManager
                  teamId={id!}
                  members={members.map(m => ({ userId: m.id, role: m.role, joinedAt: team.createdAt }))}
                  isAdmin={true}
                />
              )}
            </Box>

            <Divider sx={{ mb: 2 }} />

            {adminMembers.length > 0 && (
              <>
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  sx={{ mb: 1 }}
                >
                  Administrators
                </Typography>
                <List>
                  {adminMembers.map((member) => (
                    <ListItem
                      key={member.id}
                      sx={{
                        bgcolor: 'action.hover',
                        borderRadius: 1,
                        mb: 1,
                      }}
                    >
                      <ListItemAvatar>
                        <Avatar src={member.avatar} alt={member.username}>
                          {member.username.charAt(0).toUpperCase()}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={member.username}
                        secondary={member.email}
                      />
                      <Chip
                        icon={<AdminIcon />}
                        label="Admin"
                        size="small"
                        color="secondary"
                      />
                    </ListItem>
                  ))}
                </List>
              </>
            )}

            {regularMembers.length > 0 && (
              <>
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  sx={{ mb: 1, mt: 2 }}
                >
                  Members
                </Typography>
                <List>
                  {regularMembers.map((member) => (
                    <ListItem
                      key={member.id}
                      sx={{
                        borderRadius: 1,
                        mb: 1,
                      }}
                    >
                      <ListItemAvatar>
                        <Avatar src={member.avatar} alt={member.username}>
                          {member.username.charAt(0).toUpperCase()}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={member.username}
                        secondary={member.email}
                      />
                    </ListItem>
                  ))}
                </List>
              </>
            )}

            {members.length === 0 && (
              <Typography variant="body2" color="text.secondary" align="center">
                No members yet
              </Typography>
            )}
          </Paper>
        </Grid>
      </Grid>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Delete Team</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete <strong>{team.teamName}</strong>? This
            action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel}>Cancel</Button>
          <Button
            onClick={handleDeleteConfirm}
            color="error"
            variant="contained"
            disabled={deleteTeamMutation.isPending}
          >
            {deleteTeamMutation.isPending ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
