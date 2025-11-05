import { Snackbar, Alert, IconButton, Button } from '@mui/material';
import type { AlertColor } from '@mui/material/Alert';
import CloseIcon from '@mui/icons-material/Close';

export interface ToastProps {
  open: boolean;
  message: string;
  type?: AlertColor;
  duration?: number;
  onClose: () => void;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function Toast({
  open,
  message,
  type = 'info',
  duration = 3000,
  onClose,
  action,
}: ToastProps) {
  const handleClose = (_event?: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === 'clickaway') {
      return;
    }
    onClose();
  };

  const handleActionClick = () => {
    if (action?.onClick) {
      action.onClick();
      onClose();
    }
  };

  return (
    <Snackbar
      open={open}
      autoHideDuration={duration}
      onClose={handleClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
    >
      <Alert
        onClose={handleClose}
        severity={type}
        variant="filled"
        sx={{ width: '100%' }}
        action={
          <>
            {action && (
              <Button
                size="small"
                color="inherit"
                onClick={handleActionClick}
                sx={{ mr: 1 }}
              >
                {action.label}
              </Button>
            )}
            <IconButton
              size="small"
              aria-label="Close notification"
              color="inherit"
              onClick={handleClose}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </>
        }
      >
        {message}
      </Alert>
    </Snackbar>
  );
}
