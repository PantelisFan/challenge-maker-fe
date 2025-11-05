import { Box, Grid } from '@mui/material';
import { SkeletonCard } from './skeleton-card';

export interface SkeletonListProps {
  count?: number;
  variant?: 'tournament' | 'team' | 'match';
}

export function SkeletonList({ count = 6, variant = 'tournament' }: SkeletonListProps) {
  return (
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
      {Array.from({ length: count }).map((_, index) => (
        <Grid key={index}>
          <SkeletonCard variant={variant} />
        </Grid>
      ))}
    </Grid>
  );
}
