/**
 * TeamForm component - Create/edit team with member search
 * Requirements: 8.1, 8.2, 11.1, 11.2
 */

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Autocomplete,
  Chip,
  CircularProgress,
  FormHelperText,
  Avatar,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Checkbox,
  FormControlLabel,
} from '@mui/material';
import { Save as SaveIcon } from '@mui/icons-material';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { userApi } from '@/services/api/user.api';
import type { Team, User } from '@/types';

/**
 * Team form validation schema
 * Requirements: 11.1, 11.2
 */
const teamFormSchema = yup.object({
  teamName: yup
    .string()
    .required('Team name is required')
    .min(3, 'Name must be at least 3 characters')
    .max(50, 'Name must not exceed 50 characters')
    .trim(),
  description: yup
    .string()
    .max(500, 'Description must not exceed 500 characters')
    .trim()
    .optional(),
});

export type TeamFormData = yup.InferType<typeof teamFormSchema>;

interface TeamFormProps {
  team?: Team;
  onSubmit: (data: TeamFormData & { memberIds: string[]; adminIds: string[] }) => Promise<void>;
  isSubmitting?: boolean;
}

/**
 * TeamForm component for creating/editing teams with member search
 * Requirements: 8.1, 8.2, 11.1, 11.2
 */
export function TeamForm({ team, onSubmit, isSubmitting = false }: TeamFormProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedMembers, setSelectedMembers] = useState<User[]>([]);
  const [adminIds, setAdminIds] = useState<Set<string>>(
    new Set(team?.adminIds || [])
  );

  const debouncedSearch = useDebouncedValue(searchQuery, 300);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TeamFormData>({
    resolver: yupResolver(teamFormSchema),
    defaultValues: {
      teamName: team?.teamName || '',
      description: team?.description || '',
    },
  });

  // Search for users
  const handleSearch = async (query: string) => {
    if (!query || query.length < 2) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const results = await userApi.search(query);
      setSearchResults(results);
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

  const handleMemberSelect = (_event: any, value: User | null) => {
    if (value && !selectedMembers.find((m) => m.id === value.id)) {
      setSelectedMembers([...selectedMembers, value]);
      setSearchQuery('');
      setSearchResults([]);
    }
  };

  const handleMemberRemove = (userId: string) => {
    setSelectedMembers(selectedMembers.filter((m) => m.id !== userId));
    setAdminIds((prev) => {
      const newSet = new Set(prev);
      newSet.delete(userId);
      return newSet;
    });
  };

  const handleAdminToggle = (userId: string) => {
    setAdminIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(userId)) {
        newSet.delete(userId);
      } else {
        newSet.add(userId);
      }
      return newSet;
    });
  };

  const handleFormSubmit = async (data: TeamFormData) => {
    await onSubmit({
      ...data,
      memberIds: selectedMembers.map((m) => m.id),
      adminIds: Array.from(adminIds),
    });
  };

  return (
    <Box component="form" onSubmit={handleSubmit(handleFormSubmit)} noValidate>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Team Information
        </Typography>

        <Controller
          name="teamName"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Team Name"
              fullWidth
              required
              error={!!errors.teamName}
              helperText={errors.teamName?.message}
              sx={{ mb: 2 }}
            />
          )}
        />

        <Controller
          name="description"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Team Description"
              fullWidth
              multiline
              rows={4}
              error={!!errors.description}
              helperText={errors.description?.message || `${field.value?.length || 0}/500 characters`}
              sx={{ mb: 2 }}
            />
          )}
        />
      </Paper>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Team Members
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Search and add members to your team. You can assign admin roles to members.
        </Typography>

        <Autocomplete
          options={searchResults}
          getOptionLabel={(option) => option.username}
          inputValue={searchQuery}
          onInputChange={(_event, value) => setSearchQuery(value)}
          onChange={handleMemberSelect}
          loading={isSearching}
          filterOptions={(x) => x}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Search users"
              placeholder="Type to search..."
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
          sx={{ mb: 2 }}
        />

        {selectedMembers.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              Selected Members ({selectedMembers.length})
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {selectedMembers.map((member) => (
                <Paper
                  key={member.id}
                  variant="outlined"
                  sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}
                >
                  <Avatar src={member.avatar} alt={member.username}>
                    {member.username.charAt(0).toUpperCase()}
                  </Avatar>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="body1">{member.username}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {member.email}
                    </Typography>
                  </Box>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={adminIds.has(member.id)}
                        onChange={() => handleAdminToggle(member.id)}
                      />
                    }
                    label="Admin"
                  />
                  <Chip
                    label="Remove"
                    onDelete={() => handleMemberRemove(member.id)}
                    color="error"
                    variant="outlined"
                  />
                </Paper>
              ))}
            </Box>
          </Box>
        )}

        {selectedMembers.length === 0 && (
          <FormHelperText>
            Add at least one member to create a team
          </FormHelperText>
        )}
      </Paper>

      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
        <Button
          type="submit"
          variant="contained"
          size="large"
          startIcon={isSubmitting ? <CircularProgress size={20} /> : <SaveIcon />}
          disabled={isSubmitting || selectedMembers.length === 0}
        >
          {team ? 'Update Team' : 'Create Team'}
        </Button>
      </Box>
    </Box>
  );
}
