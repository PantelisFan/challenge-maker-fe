/**
 * TournamentListPage - displays grid of tournament cards with search and filters
 * Requirements: 3.1, 3.2, 3.4, 19.1, 16.5
 */

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Grid,
  CircularProgress,
  Alert,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Pagination,
  Skeleton,
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  SportsEsports as TournamentIcon,
  Add as AddIcon,
} from '@mui/icons-material';
import { TournamentCard } from '@/components/features/tournament/tournament-card';
import { SkeletonList } from '@/components/common';
import { useMyTournaments } from '@/hooks/use-my-tournaments';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import type { TournamentSummary, TournamentStatus, TournamentFormat } from '@/types/tournament.types';

export function TournamentListPage() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<TournamentStatus | ''>('');
  const [formatFilter, setFormatFilter] = useState<TournamentFormat | ''>('');
  const [startDateFilter, setStartDateFilter] = useState('');
  const [endDateFilter, setEndDateFilter] = useState('');
  const pageSize = 20;

  const debouncedSearch = useDebouncedValue(searchQuery, 300);

  const { data: allTournaments, isLoading, error } = useMyTournaments();

  // Memoize event handlers to prevent unnecessary re-renders
  // Requirements: 16.5
  const handleClearFilters = useCallback(() => {
    setSearchQuery('');
    setStatusFilter('');
    setFormatFilter('');
    setStartDateFilter('');
    setEndDateFilter('');
    setPage(1);
  }, []);

  const hasActiveFilters =
    searchQuery || statusFilter || formatFilter || startDateFilter || endDateFilter;

  // Reset to page 1 when filters change
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, statusFilter, formatFilter, startDateFilter, endDateFilter]);

  const handleTournamentClick = useCallback((tournament: TournamentSummary) => {
    navigate(`/tournaments/${tournament.id}`);
  }, [navigate]);

  // Helper function to derive status
  const deriveTournamentStatus = (tournament: TournamentSummary): TournamentStatus => {
    const now = new Date();
    
    if (tournament.isRunning) {
      return 'active';
    }
    
    if (tournament.endTime) {
      const endTime = new Date(tournament.endTime);
      if (now > endTime) {
        return 'completed';
      }
    }
    
    if (tournament.registrationEndDate) {
      const regEnd = new Date(tournament.registrationEndDate);
      if (now <= regEnd) {
        return 'open';
      }
    }
    
    if (tournament.startTime) {
      const startTime = new Date(tournament.startTime);
      if (now < startTime) {
        return 'open';
      }
    }
    
    return 'draft';
  };

  // Client-side filtering with memoization for performance
  // Requirements: 16.5
  const filteredTournaments = useMemo(() => {
    return (allTournaments || []).filter((tournament) => {
      // Search filter
      if (debouncedSearch) {
        const searchLower = debouncedSearch.toLowerCase();
        const matchesSearch =
          tournament.name.toLowerCase().includes(searchLower) ||
          tournament.description?.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Status filter
      if (statusFilter) {
        const tournamentStatus = deriveTournamentStatus(tournament);
        if (tournamentStatus !== statusFilter) {
          return false;
        }
      }

      // Format filter
      if (formatFilter && tournament.format !== formatFilter) {
        return false;
      }

      // Start date filter
      if (startDateFilter && tournament.startTime) {
        const tournamentDate = new Date(tournament.startTime);
        const filterDate = new Date(startDateFilter);
        if (tournamentDate < filterDate) return false;
      }

      // End date filter
      if (endDateFilter && tournament.startTime) {
        const tournamentDate = new Date(tournament.startTime);
        const filterDate = new Date(endDateFilter);
        if (tournamentDate > filterDate) return false;
      }

      return true;
    });
  }, [allTournaments, debouncedSearch, statusFilter, formatFilter, startDateFilter, endDateFilter]);

  // Client-side pagination with memoization
  // Requirements: 16.5
  const { totalPages, tournaments } = useMemo(() => {
    const total = Math.ceil(filteredTournaments.length / pageSize);
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginated = filteredTournaments.slice(startIndex, endIndex);
    
    return {
      totalPages: total,
      tournaments: paginated,
    };
  }, [filteredTournaments, page, pageSize]);

  const handlePageChange = useCallback((_event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <Container sx={{ py: 4 }}>
      {/* Header with Create Button - Always visible */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            Tournaments
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Browse and join competitive tournaments
          </Typography>
        </Box>
        <Button
          variant="contained"
          size="large"
          startIcon={<AddIcon />}
          onClick={() => navigate('/tournaments/create')}
          sx={{
            px: 3,
            py: 1.5,
            fontWeight: 600,
            boxShadow: 2,
            '&:hover': {
              boxShadow: 4,
            },
          }}
        >
          Create Tournament
        </Button>
      </Box>

      {/* Loading State with Skeleton */}
      {isLoading && (
        <Box>
          {/* Search and filters skeleton */}
          <Box sx={{ mb: 3 }}>
            <Skeleton variant="rounded" height={56} sx={{ mb: 2 }} />
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Skeleton variant="rounded" width={120} height={40} />
              <Skeleton variant="rounded" width={150} height={40} />
              <Skeleton variant="rounded" width={150} height={40} />
              <Skeleton variant="rounded" width={150} height={40} />
            </Box>
          </Box>
          <SkeletonList count={6} variant="tournament" />
        </Box>
      )}

      {/* Error State */}
      {error && !isLoading && (
        <Alert severity="error" sx={{ mb: 3 }}>
          Failed to load tournaments. Please try again later.
        </Alert>
      )}

      {/* Content - Only show when not loading */}
      {!isLoading && (
        <>

      <Box sx={{ mb: 3 }}>
        <TextField
          fullWidth
          placeholder="Search tournaments..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2 }}
        />

        <Box
          sx={{
            display: 'flex',
            gap: 2,
            flexWrap: 'wrap',
            alignItems: 'center',
          }}
        >
          <FilterIcon color="action" />

          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={statusFilter}
              label="Status"
              onChange={(e) => setStatusFilter(e.target.value as TournamentStatus | '')}
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="draft">Draft</MenuItem>
              <MenuItem value="open">Open</MenuItem>
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="completed">Completed</MenuItem>
              <MenuItem value="cancelled">Cancelled</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Format</InputLabel>
            <Select
              value={formatFilter}
              label="Format"
              onChange={(e) => setFormatFilter(e.target.value as TournamentFormat | '')}
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="single-elimination">Single Elimination</MenuItem>
              <MenuItem value="double-elimination">Double Elimination</MenuItem>
              <MenuItem value="round-robin">Round Robin</MenuItem>
              <MenuItem value="swiss">Swiss</MenuItem>
            </Select>
          </FormControl>

          <TextField
            size="small"
            type="date"
            label="Start Date From"
            value={startDateFilter}
            onChange={(e) => setStartDateFilter(e.target.value)}
            InputLabelProps={{ shrink: true }}
            sx={{ minWidth: 150 }}
          />

          <TextField
            size="small"
            type="date"
            label="Start Date To"
            value={endDateFilter}
            onChange={(e) => setEndDateFilter(e.target.value)}
            InputLabelProps={{ shrink: true }}
            sx={{ minWidth: 150 }}
          />

          {hasActiveFilters && (
            <Button
              variant="outlined"
              size="small"
              onClick={handleClearFilters}
            >
              Clear Filters
            </Button>
          )}
        </Box>
      </Box>

      {tournaments.length === 0 ? (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            py: 8,
            textAlign: 'center',
          }}
        >
          <TournamentIcon
            sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }}
          />
          <Typography variant="h6" gutterBottom>
            No tournaments found
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {hasActiveFilters
              ? 'Try adjusting your search or filters to find tournaments'
              : 'No tournaments are available at the moment'}
          </Typography>
          {hasActiveFilters && (
            <Button variant="outlined" onClick={handleClearFilters}>
              Clear Filters
            </Button>
          )}
        </Box>
      ) : (
        <Grid
          container
          spacing={3}
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
            },
            gap: 3,
          }}
        >
          {tournaments.map((tournament) => (
            <Grid key={tournament.id}>
              <TournamentCard
                tournament={tournament}
                onClick={handleTournamentClick}
              />
            </Grid>
          ))}
        </Grid>
      )}

      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            size="large"
            showFirstButton
            showLastButton
          />
        </Box>
      )}
      </>
      )}
    </Container>
  );
}
