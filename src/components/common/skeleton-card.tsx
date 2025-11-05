import { Card, CardContent, Skeleton, Box } from '@mui/material';

export interface SkeletonCardProps {
  variant?: 'tournament' | 'team' | 'match';
}

export function SkeletonCard({ variant = 'tournament' }: SkeletonCardProps) {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <CardContent>
        {/* Title */}
        <Skeleton variant="text" width="80%" height={32} sx={{ mb: 1 }} />
        
        {/* Subtitle/Description */}
        <Skeleton variant="text" width="60%" height={20} sx={{ mb: 2 }} />
        
        {variant === 'tournament' && (
          <>
            {/* Format badge and status */}
            <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
              <Skeleton variant="rounded" width={120} height={24} />
              <Skeleton variant="rounded" width={80} height={24} />
            </Box>
            
            {/* Participant count */}
            <Skeleton variant="text" width="40%" height={20} />
          </>
        )}
        
        {variant === 'team' && (
          <>
            {/* Member count */}
            <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
              <Skeleton variant="rounded" width={100} height={24} />
            </Box>
            
            {/* Stats */}
            <Skeleton variant="text" width="50%" height={20} />
          </>
        )}
        
        {variant === 'match' && (
          <>
            {/* Participants */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Skeleton variant="text" width="40%" height={24} />
              <Skeleton variant="text" width="40%" height={24} />
            </Box>
            
            {/* Score */}
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
              <Skeleton variant="text" width={40} height={32} />
              <Skeleton variant="text" width={20} height={32} />
              <Skeleton variant="text" width={40} height={32} />
            </Box>
          </>
        )}
      </CardContent>
    </Card>
  );
}
