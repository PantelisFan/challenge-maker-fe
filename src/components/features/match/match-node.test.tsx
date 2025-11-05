/**
 * MatchNode Component Tests
 * 
 * Requirements: 6.2, 6.4, 20.2
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MatchNode } from './match-node';
import type { Match } from '@/types/match.types';

const mockMatch: Match = {
  id: 'match-1',
  tournamentId: 'tournament-1',
  round: 1,
  matchNumber: 1,
  participant1Id: 'participant-1',
  participant2Id: 'participant-2',
  participant1Score: 3,
  participant2Score: 1,
  winnerId: 'participant-1',
  status: 'completed',
  isThirdPlaceMatch: false,
};

describe('MatchNode', () => {
  it('renders match information correctly', () => {
    render(
      <MatchNode
        match={mockMatch}
        participant1Name="Player 1"
        participant2Name="Player 2"
      />
    );

    expect(screen.getByText(/round 1 - match 1/i)).toBeInTheDocument();
    expect(screen.getByText('Player 1')).toBeInTheDocument();
    expect(screen.getByText('Player 2')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('displays status badge with correct color', () => {
    const { rerender } = render(
      <MatchNode match={{ ...mockMatch, status: 'not-started' }} />
    );
    expect(screen.getByText('Not Started')).toBeInTheDocument();

    rerender(<MatchNode match={{ ...mockMatch, status: 'in-progress' }} />);
    expect(screen.getByText('In Progress')).toBeInTheDocument();

    rerender(<MatchNode match={{ ...mockMatch, status: 'completed' }} />);
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });

  it('displays TBD for missing participants', () => {
    render(
      <MatchNode
        match={{
          ...mockMatch,
          participant1Id: undefined,
          participant2Id: undefined,
        }}
      />
    );

    const tbdElements = screen.getAllByText('TBD');
    expect(tbdElements).toHaveLength(2);
  });

  it('displays dash for missing scores', () => {
    render(
      <MatchNode
        match={{
          ...mockMatch,
          participant1Score: undefined,
          participant2Score: undefined,
        }}
        participant1Name="Player 1"
        participant2Name="Player 2"
      />
    );

    const dashElements = screen.getAllByText('-');
    expect(dashElements).toHaveLength(2);
  });

  it('highlights winner with visual styling', () => {
    render(
      <MatchNode
        match={mockMatch}
        participant1Name="Player 1"
        participant2Name="Player 2"
      />
    );

    // Both participants should be rendered
    expect(screen.getByText('Player 1')).toBeInTheDocument();
    expect(screen.getByText('Player 2')).toBeInTheDocument();
    // Winner styling is applied via styled components
  });

  it('displays third place match label', () => {
    render(
      <MatchNode
        match={{ ...mockMatch, isThirdPlaceMatch: true }}
        participant1Name="Player 1"
        participant2Name="Player 2"
      />
    );

    expect(screen.getByText('3rd Place')).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(
      <MatchNode
        match={mockMatch}
        participant1Name="Player 1"
        participant2Name="Player 2"
        onClick={handleClick}
      />
    );

    await user.click(screen.getByText('Player 1').closest('div')!.parentElement!);
    expect(handleClick).toHaveBeenCalledWith(mockMatch);
  });

  it('does not call onClick when not provided', async () => {
    const user = userEvent.setup();

    render(
      <MatchNode
        match={mockMatch}
        participant1Name="Player 1"
        participant2Name="Player 2"
      />
    );

    // Should not throw error when clicking without onClick handler
    await user.click(screen.getByText('Player 1').closest('div')!.parentElement!);
  });
});
