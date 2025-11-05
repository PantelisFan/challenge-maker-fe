/**
 * TeamListPage - Display list of teams with search functionality
 * Requirements: 8.5, 19.1, 16.5
 */

import { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  TextField,
  Grid,
  Button,
  InputAdornment,
  CircularProgress,
  Alert,
} from '@mui/material';
import {
  Search as SearchIcon,
  Add as AddIcon,
} from '@mui/icons-material';
import { useMyTeams } from '@/hooks/use-teams';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { TeamCard } from '@/components/features/team';
import { LoadingSpinner, SkeletonList } from '@/components/common';
import type { Team } from '@/types';

/**
 * TeamListPage component with grid of team cards and search functionality
 * Requirements: 8.5, 19.1
 */
export function TeamListPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebouncedValue(searchQuery, 300);

  const { data: teams, isLoading, error } = useMyTeams();

  // Memoize event handlers to prevent unnecessary re-renders
  // Requirements: 16.5
  const handleTeamClick = useCallback((team: Team) => {
    navigate(`/teams/${team.id}`);
  }, [navigate]);

  const handleCreateTeam = useCallback(() => {
    navigate('/teams/create');
  }, [navigate]);

  // Filter teams based on search query with memoization for performance
  // Requirements: 16.5
  const filteredTeams = useMemo(() => {
    if (!teams) return [];
    if (!debouncedSearch) return teams;
    
    const query = debouncedSearch.toLowerCase();
    return teams.filter((team) => 
      team.teamName.toLowerCase().includes(query) ||
      team.description?.toLowerCase().includes(query)
    );
  }, [teams, debouncedSearch]);

  if (isLoading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 3,
            }}
          >
            <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
              Teams
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleCreateTeam}
              sx={{ minWidth: 140 }}
            >
              Create Team
            </Button>
          </Box>
          <TextField
            fullWidth
            placeholder="Search teams by name or bio..."
            disabled
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 3 }}
          />
        </Box>
        <SkeletonList count={6} variant="team" />
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">
          Failed to load teams. Please try again later.
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 3,
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
            Teams
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleCreateTeam}
            sx={{ minWidth: 140 }}
          >
            Create Team
          </Button>
        </Box>

        <TextField
          fullWidth
          placeholder="Search teams by name or bio..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            endAdornment: searchQuery && (
              <InputAdornment position="end">
                {isLoading && <CircularProgress size={20} />}
              </InputAdornment>
            ),
          }}
          sx={{ mb: 3 }}
        />
      </Box>

      {filteredTeams && filteredTeams.length > 0 ? (
        <Grid container spacing={3}>
          {filteredTeams.map((team) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={team.id}>
              <TeamCard team={team} onClick={handleTeamClick} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box
          sx={{
            textAlign: 'center',
            py: 8,
          }}
        >
          <Typography variant="h6" color="text.secondary" gutterBottom>
            {debouncedSearch
              ? 'No teams found matching your search'
              : 'No teams available'}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            {debouncedSearch
              ? 'Try adjusting your search terms'
              : 'Create your first team to get started'}
          </Typography>
          {!debouncedSearch && (
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleCreateTeam}
            >
              Create Team
            </Button>
          )}
        </Box>
      )}
    </Container>
  );
}
