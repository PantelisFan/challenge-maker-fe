/**
 * StatusBadge Component
 * 
 * Color-coded status badge component for consistent status display
 * Requirements: 20.2
 * 
 * Color mapping:
 * - Green (success): Completed, successful operations
 * - Yellow (warning): Pending, in-progress states
 * - Red (error): Failed, cancelled, error states
 * - Blue (info): Information, open states
 * - Gray (default): Draft, neutral states
 */

import { Chip } from '@mui/material';
import type { ChipProps } from '@mui/material/Chip';

export type StatusType = 'success' | 'warning' | 'error' | 'info' | 'default';

interface StatusBadgeProps extends Omit<ChipProps, 'color'> {
  status: StatusType;
  label: string;
}

/**
 * StatusBadge component for displaying color-coded status indicators
 */
export function StatusBadge({ status, label, ...props }: StatusBadgeProps) {
  return (
    <Chip
      label={label}
      color={status}
      size="small"
      {...props}
      sx={{
        borderRadius: '8px',
        fontWeight: 500,
        ...props.sx,
      }}
    />
  );
}

/**
 * Helper function to map common status strings to StatusType
 */
export function getStatusType(status: string): StatusType {
  const statusLower = status.toLowerCase();
  
  // Success states (green)
  if (['completed', 'success', 'active', 'winner', 'approved'].includes(statusLower)) {
    return 'success';
  }
  
  // Warning states (yellow/orange)
  if (['pending', 'in-progress', 'in_progress', 'warning'].includes(statusLower)) {
    return 'warning';
  }
  
  // Error states (red)
  if (['error', 'failed', 'cancelled', 'rejected', 'eliminated'].includes(statusLower)) {
    return 'error';
  }
  
  // Info states (blue)
  if (['info', 'open', 'registered', 'information'].includes(statusLower)) {
    return 'info';
  }
  
  // Default state (gray)
  return 'default';
}

/**
 * Tournament-specific status badge
 */
export function TournamentStatusBadge({ status }: { status: string }) {
  const statusMap: Record<string, { type: StatusType; label: string }> = {
    draft: { type: 'default', label: 'Draft' },
    open: { type: 'info', label: 'Open' },
    active: { type: 'success', label: 'Active' },
    completed: { type: 'success', label: 'Completed' },
    cancelled: { type: 'error', label: 'Cancelled' },
  };

  const statusConfig = statusMap[status.toLowerCase()] || {
    type: 'default' as StatusType,
    label: status,
  };

  return <StatusBadge status={statusConfig.type} label={statusConfig.label} />;
}

/**
 * Match-specific status badge
 */
export function MatchStatusBadge({ status }: { status: string }) {
  const statusMap: Record<string, { type: StatusType; label: string }> = {
    'not-started': { type: 'default', label: 'Not Started' },
    'in-progress': { type: 'warning', label: 'In Progress' },
    completed: { type: 'success', label: 'Completed' },
  };

  const statusConfig = statusMap[status.toLowerCase()] || {
    type: 'default' as StatusType,
    label: status,
  };

  return <StatusBadge status={statusConfig.type} label={statusConfig.label} />;
}

/**
 * Participant-specific status badge
 */
export function ParticipantStatusBadge({ status }: { status: string }) {
  const statusMap: Record<string, { type: StatusType; label: string }> = {
    registered: { type: 'info', label: 'Registered' },
    active: { type: 'success', label: 'Active' },
    eliminated: { type: 'error', label: 'Eliminated' },
    winner: { type: 'success', label: 'Winner' },
  };

  const statusConfig = statusMap[status.toLowerCase()] || {
    type: 'default' as StatusType,
    label: status,
  };

  return <StatusBadge status={statusConfig.type} label={statusConfig.label} />;
}
