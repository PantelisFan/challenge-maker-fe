import { Box, Container, Paper, Skeleton, Divider } from '@mui/material';

export interface SkeletonDetailProps {
  variant?: 'tournament' | 'team';
}

export function SkeletonDetail({ variant = 'tournament' }: SkeletonDetailProps) {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3 }}>
          {/* Avatar/Icon */}
          <Skeleton variant="circular" width={100} height={100} />
          
          <Box sx={{ flexGrow: 1 }}>
            {/* Title */}
            <Skeleton variant="text" width="60%" height={48} sx={{ mb: 1 }} />
            
            {/* Badges/Chips */}
            <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
              <Skeleton variant="rounded" width={120} height={32} />
              <Skeleton variant="rounded" width={100} height={32} />
              <Skeleton variant="rounded" width={80} height={32} />
            </Box>
            
            {/* Description */}
            <Skeleton variant="text" width="80%" height={20} />
            <Skeleton variant="text" width="70%" height={20} />
          </Box>
          
          {/* Action buttons */}
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Skeleton variant="circular" width={40} height={40} />
            <Skeleton variant="circular" width={40} height={40} />
          </Box>
        </Box>
      </Paper>
      
      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Box sx={{ display: 'flex', gap: 3, px: 2 }}>
          <Skeleton variant="text" width={80} height={48} />
          <Skeleton variant="text" width={80} height={48} />
          <Skeleton variant="text" width={80} height={48} />
          <Skeleton variant="text" width={80} height={48} />
        </Box>
      </Box>
      
      {/* Content */}
      <Paper sx={{ p: 3 }}>
        <Skeleton variant="text" width="40%" height={32} sx={{ mb: 2 }} />
        <Divider sx={{ mb: 3 }} />
        
        {/* Content rows */}
        {[1, 2, 3, 4, 5].map((i) => (
          <Box key={i} sx={{ mb: 2 }}>
            <Skeleton variant="text" width="100%" height={20} />
            <Skeleton variant="text" width="90%" height={20} />
          </Box>
        ))}
      </Paper>
    </Container>
  );
}
