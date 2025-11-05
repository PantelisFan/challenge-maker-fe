/**
 * TeamMemberManager component - Add/remove member controls for team admins
 * Requirements: 8.4
 */

import { useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Autocomplete,
  CircularProgress,
  Avatar,
  ListItem,
  ListItemAvatar,
  ListItemText,
  IconButton,
  Chip,
  FormControlLabel,
  Checkbox,
  Typography,
} from '@mui/material';
import {
  PersonAdd as PersonAddIcon,
  PersonRemove as PersonRemoveIcon,
} from '@mui/icons-material';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { useTeamMembers } from '@/hooks/use-team-members';
import { userApi } from '@/services/api/user.api';
import { useToast } from '@/contexts/notification-context';
import type { User, TeamMember } from '@/types';

interface TeamMemberManagerProps {
  teamId: string;
  members: TeamMember[];
  isAdmin: boolean;
}

/**
 * TeamMemberManager component for adding/removing team members
 * Requirements: 8.4
 */
export function TeamMemberManager({
  teamId,
  members,
  isAdmin,
}: TeamMemberManagerProps) {
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [removeDialogOpen, setRemoveDialogOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [makeAdmin, setMakeAdmin] = useState(false);

  const debouncedSearch = useDebouncedValue(searchQuery, 300);
  const { showSuccess, showError } = useToast();
  const { addMember, removeMember } = useTeamMembers(teamId);

  // Search for users
  const handleSearch = async (query: string) => {
    if (!query || query.length < 2) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const results = await userApi.search(query);
      // Filter out users who are already members
      const memberIds = new Set(members.map((m) => m.userId));
      const filteredResults = results.filter((user) => !memberIds.has(user.id));
      setSearchResults(filteredResults);
    } catch (error) {
      console.error('Failed to search users:', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  // Effect to trigger search when debounced value changes
  useState(() => {
    if (debouncedSearch) {
      handleSearch(debouncedSearch);
    }
  });

  const handleAddMemberClick = () => {
    setAddDialogOpen(true);
    setSearchQuery('');
    setSearchResults([]);
    setMakeAdmin(false);
  };

  const handleAddMemberConfirm = async (user: User | null) => {
    if (!user) return;

    try {
      await addMember.mutateAsync({
        userId: user.id,
        role: makeAdmin ? 'admin' : 'member',
      });
      showSuccess(`${user.username} added to team`);
      setAddDialogOpen(false);
      setSearchQuery('');
      setSearchResults([]);
      setMakeAdmin(false);
    } catch (error) {
      showError('Failed to add member');
    }
  };

  const handleRemoveMemberClick = (member: TeamMember) => {
    setSelectedMember(member);
    setRemoveDialogOpen(true);
  };

  const handleRemoveMemberConfirm = async () => {
    if (!selectedMember) return;

    try {
      await removeMember.mutateAsync(selectedMember.userId);
      showSuccess('Member removed from team');
      setRemoveDialogOpen(false);
      setSelectedMember(null);
    } catch (error) {
      showError('Failed to remove member');
    }
  };

  const handleRemoveMemberCancel = () => {
    setRemoveDialogOpen(false);
    setSelectedMember(null);
  };

  if (!isAdmin) {
    return null;
  }

  return (
    <>
      <Button
        variant="outlined"
        startIcon={<PersonAddIcon />}
        onClick={handleAddMemberClick}
        size="small"
      >
        Add Member
      </Button>

      {/* Add Member Dialog */}
      <Dialog
        open={addDialogOpen}
        onClose={() => setAddDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Add Team Member</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <Autocomplete
              options={searchResults}
              getOptionLabel={(option) => option.username}
              inputValue={searchQuery}
              onInputChange={(_event, value) => setSearchQuery(value)}
              onChange={(_event, value) => handleAddMemberConfirm(value)}
              loading={isSearching}
              filterOptions={(x) => x}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Search users"
                  placeholder="Type to search..."
                  autoFocus
                  InputProps={{
                    ...params.InputProps,
                    endAdornment: (
                      <>
                        {isSearching && <CircularProgress size={20} />}
                        {params.InputProps.endAdornment}
                      </>
                    ),
                  }}
                />
              )}
              renderOption={(props, option) => (
                <ListItem {...props} key={option.id}>
                  <ListItemAvatar>
                    <Avatar src={option.avatar} alt={option.username}>
                      {option.username.charAt(0).toUpperCase()}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={option.username}
                    secondary={option.email}
                  />
                </ListItem>
              )}
            />

            <FormControlLabel
              control={
                <Checkbox
                  checked={makeAdmin}
                  onChange={(e) => setMakeAdmin(e.target.checked)}
                />
              }
              label="Make this user an admin"
              sx={{ mt: 2 }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddDialogOpen(false)}>Cancel</Button>
        </DialogActions>
      </Dialog>

      {/* Remove Member Dialog */}
      <Dialog
        open={removeDialogOpen}
        onClose={handleRemoveMemberCancel}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Remove Team Member</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to remove{' '}
            <strong>{selectedMember?.userId}</strong> from the team?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleRemoveMemberCancel}>Cancel</Button>
          <Button
            onClick={handleRemoveMemberConfirm}
            color="error"
            variant="contained"
            disabled={removeMember.isPending}
          >
            {removeMember.isPending ? 'Removing...' : 'Remove'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

interface TeamMemberListItemProps {
  member: TeamMember;
  isAdmin: boolean;
  canRemove: boolean;
  onRemove: (member: TeamMember) => void;
}

/**
 * TeamMemberListItem component for displaying a team member with remove control
 */
export function TeamMemberListItem({
  member,
  isAdmin,
  canRemove,
  onRemove,
}: TeamMemberListItemProps) {
  return (
    <ListItem
      sx={{
        bgcolor: member.role === 'admin' ? 'action.hover' : 'transparent',
        borderRadius: 1,
        mb: 1,
      }}
      secondaryAction={
        canRemove && (
          <IconButton
            edge="end"
            aria-label="remove member"
            onClick={() => onRemove(member)}
            color="error"
          >
            <PersonRemoveIcon />
          </IconButton>
        )
      }
    >
      <ListItemAvatar>
        <Avatar>{member.userId.charAt(0).toUpperCase()}</Avatar>
      </ListItemAvatar>
      <ListItemText
        primary={member.userId}
        secondary={`Joined ${new Date(member.joinedAt).toLocaleDateString()}`}
      />
      {member.role === 'admin' && (
        <Chip label="Admin" color="secondary" size="small" sx={{ mr: 1 }} />
      )}
    </ListItem>
  );
}
