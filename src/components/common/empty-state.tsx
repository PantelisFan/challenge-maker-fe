/**
 * EmptyState component for displaying no results message with suggestions
 * Requirements: 19.5
 */

import { Box, Typography, Button } from '@mui/material';
import { ReactNode } from 'react';
import {
  SearchOff as SearchOffIcon,
  Inbox as InboxIcon,
  FilterAltOff as FilterAltOffIcon,
} from '@mui/icons-material';

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  iconType?: 'search' | 'inbox' | 'filter';
  suggestions?: string[];
  action?: {
    label: string;
    onClick: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
}

/**
 * Component for displaying empty state with helpful suggestions
 */
export function EmptyState({
  title,
  description,
  icon,
  iconType = 'inbox',
  suggestions = [],
  action,
  secondaryAction,
}: EmptyStateProps) {
  const getDefaultIcon = () => {
    switch (iconType) {
      case 'search':
        return <SearchOffIcon sx={{ fontSize: 80, color: 'text.secondary' }} />;
      case 'filter':
        return <FilterAltOffIcon sx={{ fontSize: 80, color: 'text.secondary' }} />;
      case 'inbox':
      default:
        return <InboxIcon sx={{ fontSize: 80, color: 'text.secondary' }} />;
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 8,
        px: 3,
        textAlign: 'center',
        maxWidth: 600,
        mx: 'auto',
      }}
    >
      {/* Icon */}
      <Box sx={{ mb: 3 }}>{icon || getDefaultIcon()}</Box>

      {/* Title */}
      <Typography
        variant="h5"
        component="h2"
        gutterBottom
        sx={{ fontWeight: 600, color: 'text.primary' }}
      >
        {title}
      </Typography>

      {/* Description */}
      {description && (
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 3, maxWidth: 500 }}
        >
          {description}
        </Typography>
      )}

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <Box sx={{ mb: 3, textAlign: 'left', width: '100%', maxWidth: 400 }}>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 1, fontWeight: 600 }}
          >
            Try the following:
          </Typography>
          <Box component="ul" sx={{ m: 0, pl: 3 }}>
            {suggestions.map((suggestion, index) => (
              <Typography
                key={index}
                component="li"
                variant="body2"
                color="text.secondary"
                sx={{ mb: 0.5 }}
              >
                {suggestion}
              </Typography>
            ))}
          </Box>
        </Box>
      )}

      {/* Actions */}
      {(action || secondaryAction) && (
        <Box
          sx={{
            display: 'flex',
            gap: 2,
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          {action && (
            <Button
              variant="contained"
              onClick={action.onClick}
              sx={{ minWidth: 140 }}
            >
              {action.label}
            </Button>
          )}
          {secondaryAction && (
            <Button
              variant="outlined"
              onClick={secondaryAction.onClick}
              sx={{ minWidth: 140 }}
            >
              {secondaryAction.label}
            </Button>
          )}
        </Box>
      )}
    </Box>
  );
}
