/**
 * ClearFiltersButton component for resetting filters
 * Requirements: 19.4
 */

import { Button } from '@mui/material';
import { Clear as ClearIcon } from '@mui/icons-material';

export interface ClearFiltersButtonProps {
  onClick: () => void;
  disabled?: boolean;
  variant?: 'text' | 'outlined' | 'contained';
  size?: 'small' | 'medium' | 'large';
  showIcon?: boolean;
  label?: string;
}

/**
 * Button component for clearing all active filters
 */
export function ClearFiltersButton({
  onClick,
  disabled = false,
  variant = 'outlined',
  size = 'small',
  showIcon = true,
  label = 'Clear Filters',
}: ClearFiltersButtonProps) {
  return (
    <Button
      variant={variant}
      size={size}
      onClick={onClick}
      disabled={disabled}
      startIcon={showIcon ? <ClearIcon /> : undefined}
      sx={{
        minWidth: 120,
        transition: 'all 0.2s',
        '&:hover': {
          transform: 'translateY(-1px)',
          boxShadow: 1,
        },
      }}
    >
      {label}
    </Button>
  );
}
