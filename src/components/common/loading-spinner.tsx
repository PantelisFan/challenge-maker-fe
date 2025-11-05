import { CircularProgress, Box, Backdrop } from '@mui/material';

export interface LoadingSpinnerProps {
  size?: 'small' | 'medium' | 'large';
  fullScreen?: boolean;
}

const sizeMap = {
  small: 24,
  medium: 40,
  large: 60,
};

export function LoadingSpinner({
  size = 'medium',
  fullScreen = false,
}: LoadingSpinnerProps) {
  const spinnerSize = sizeMap[size];

  if (fullScreen) {
    return (
      <Backdrop
        open={true}
        sx={{
          color: '#fff',
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
        }}
      >
        <CircularProgress color="inherit" size={spinnerSize} />
      </Backdrop>
    );
  }

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100px"
      role="status"
      aria-label="Loading"
    >
      <CircularProgress size={spinnerSize} />
    </Box>
  );
}
