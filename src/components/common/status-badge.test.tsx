/**
 * StatusBadge Component Tests
 * Requirements: 20.2
 */

import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from '@/styles/theme';
import {
  StatusBadge,
  TournamentStatusBadge,
  MatchStatusBadge,
  ParticipantStatusBadge,
  getStatusType,
} from './status-badge';

const renderWithTheme = (component: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{component}</ThemeProvider>);
};

describe('StatusBadge', () => {
  it('renders with success status', () => {
    renderWithTheme(<StatusBadge status="success" label="Completed" />);
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });

  it('renders with warning status', () => {
    renderWithTheme(<StatusBadge status="warning" label="Pending" />);
    expect(screen.getByText('Pending')).toBeInTheDocument();
  });

  it('renders with error status', () => {
    renderWithTheme(<StatusBadge status="error" label="Failed" />);
    expect(screen.getByText('Failed')).toBeInTheDocument();
  });

  it('renders with info status', () => {
    renderWithTheme(<StatusBadge status="info" label="Open" />);
    expect(screen.getByText('Open')).toBeInTheDocument();
  });

  it('renders with default status', () => {
    renderWithTheme(<StatusBadge status="default" label="Draft" />);
    expect(screen.getByText('Draft')).toBeInTheDocument();
  });
});

describe('getStatusType', () => {
  it('returns success for completed status', () => {
    expect(getStatusType('completed')).toBe('success');
    expect(getStatusType('success')).toBe('success');
    expect(getStatusType('active')).toBe('success');
  });

  it('returns warning for pending status', () => {
    expect(getStatusType('pending')).toBe('warning');
    expect(getStatusType('in-progress')).toBe('warning');
  });

  it('returns error for failed status', () => {
    expect(getStatusType('error')).toBe('error');
    expect(getStatusType('cancelled')).toBe('error');
  });

  it('returns info for open status', () => {
    expect(getStatusType('info')).toBe('info');
    expect(getStatusType('open')).toBe('info');
  });

  it('returns default for unknown status', () => {
    expect(getStatusType('unknown')).toBe('default');
  });
});

describe('TournamentStatusBadge', () => {
  it('renders draft status correctly', () => {
    renderWithTheme(<TournamentStatusBadge status="draft" />);
    expect(screen.getByText('Draft')).toBeInTheDocument();
  });

  it('renders open status correctly', () => {
    renderWithTheme(<TournamentStatusBadge status="open" />);
    expect(screen.getByText('Open')).toBeInTheDocument();
  });

  it('renders active status correctly', () => {
    renderWithTheme(<TournamentStatusBadge status="active" />);
    expect(screen.getByText('Active')).toBeInTheDocument();
  });

  it('renders completed status correctly', () => {
    renderWithTheme(<TournamentStatusBadge status="completed" />);
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });

  it('renders cancelled status correctly', () => {
    renderWithTheme(<TournamentStatusBadge status="cancelled" />);
    expect(screen.getByText('Cancelled')).toBeInTheDocument();
  });
});

describe('MatchStatusBadge', () => {
  it('renders not-started status correctly', () => {
    renderWithTheme(<MatchStatusBadge status="not-started" />);
    expect(screen.getByText('Not Started')).toBeInTheDocument();
  });

  it('renders in-progress status correctly', () => {
    renderWithTheme(<MatchStatusBadge status="in-progress" />);
    expect(screen.getByText('In Progress')).toBeInTheDocument();
  });

  it('renders completed status correctly', () => {
    renderWithTheme(<MatchStatusBadge status="completed" />);
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });
});

describe('ParticipantStatusBadge', () => {
  it('renders registered status correctly', () => {
    renderWithTheme(<ParticipantStatusBadge status="registered" />);
    expect(screen.getByText('Registered')).toBeInTheDocument();
  });

  it('renders active status correctly', () => {
    renderWithTheme(<ParticipantStatusBadge status="active" />);
    expect(screen.getByText('Active')).toBeInTheDocument();
  });

  it('renders eliminated status correctly', () => {
    renderWithTheme(<ParticipantStatusBadge status="eliminated" />);
    expect(screen.getByText('Eliminated')).toBeInTheDocument();
  });

  it('renders winner status correctly', () => {
    renderWithTheme(<ParticipantStatusBadge status="winner" />);
    expect(screen.getByText('Winner')).toBeInTheDocument();
  });
});
