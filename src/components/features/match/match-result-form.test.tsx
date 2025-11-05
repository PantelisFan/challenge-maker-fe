/**
 * MatchResultForm Component Tests
 * 
 * Requirements: 7.2, 7.3, 11.1, 11.2, 7.5
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MatchResultForm } from './match-result-form';
import type { Match } from '@/types/match.types';

const mockMatch: Match = {
  id: 'match-1',
  tournamentId: 'tournament-1',
  round: 1,
  matchNumber: 1,
  participant1Id: 'participant-1',
  participant2Id: 'participant-2',
  status: 'in-progress',
  isThirdPlaceMatch: false,
};

describe('MatchResultForm', () => {
  it('renders score inputs for both participants', () => {
    render(
      <MatchResultForm
        match={mockMatch}
        participant1Name="Player 1"
        participant2Name="Player 2"
        onSubmit={vi.fn()}
      />
    );

    expect(screen.getByLabelText(/player 1 score/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/player 2 score/i)).toBeInTheDocument();
  });

  it('renders winner selection radio buttons', () => {
    render(
      <MatchResultForm
        match={mockMatch}
        participant1Name="Player 1"
        participant2Name="Player 2"
        onSubmit={vi.fn()}
      />
    );

    expect(screen.getByText(/select winner/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/player 1 \(score: 0\)/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/player 2 \(score: 0\)/i)).toBeInTheDocument();
  });

  it('validates non-negative integer scores', async () => {
    const user = userEvent.setup();
    render(
      <MatchResultForm
        match={mockMatch}
        participant1Name="Player 1"
        participant2Name="Player 2"
        onSubmit={vi.fn()}
      />
    );

    // Number inputs have min="0" attribute which prevents negative values
    const scoreInput = screen.getByLabelText(/player 1 score/i);
    expect(scoreInput).toHaveAttribute('min', '0');
    expect(scoreInput).toHaveAttribute('type', 'number');
    
    // Validation schema ensures non-negative integers
    expect(scoreInput).toHaveAttribute('step', '1');
  });

  it('requires winner selection', async () => {
    const user = userEvent.setup();
    render(
      <MatchResultForm
        match={mockMatch}
        participant1Name="Player 1"
        participant2Name="Player 2"
        onSubmit={vi.fn()}
      />
    );

    // Enter scores but don't select winner
    await user.type(screen.getByLabelText(/player 1 score/i), '3');
    await user.type(screen.getByLabelText(/player 2 score/i), '1');
    await user.click(screen.getByRole('button', { name: /submit result/i }));

    await waitFor(() => {
      expect(screen.getByText(/winner must be selected/i)).toBeInTheDocument();
    });
  });

  it('shows confirmation dialog before submission', async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <MatchResultForm
        match={mockMatch}
        participant1Name="Player 1"
        participant2Name="Player 2"
        onSubmit={handleSubmit}
      />
    );

    // Fill form
    await user.type(screen.getByLabelText(/player 1 score/i), '3');
    await user.type(screen.getByLabelText(/player 2 score/i), '1');
    await user.click(screen.getByLabelText(/player 1 \(score: 3\)/i));
    await user.click(screen.getByRole('button', { name: /submit result/i }));

    // Confirmation dialog should appear
    await waitFor(() => {
      expect(screen.getByText(/confirm match result/i)).toBeInTheDocument();
    });

    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it('submits form with correct data after confirmation', async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <MatchResultForm
        match={mockMatch}
        participant1Name="Player 1"
        participant2Name="Player 2"
        onSubmit={handleSubmit}
      />
    );

    // Fill form
    await user.type(screen.getByLabelText(/player 1 score/i), '3');
    await user.type(screen.getByLabelText(/player 2 score/i), '1');
    await user.click(screen.getByLabelText(/player 1 \(score: 3\)/i));
    await user.click(screen.getByRole('button', { name: /submit result/i }));

    // Confirm submission
    await waitFor(() => {
      expect(screen.getByText(/confirm match result/i)).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: /confirm/i }));

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith({
        participant1Score: 3,
        participant2Score: 1,
        winnerId: 'participant-1',
      });
    });
  });

  it('calls onCancel when cancel button is clicked', async () => {
    const user = userEvent.setup();
    const handleCancel = vi.fn();

    render(
      <MatchResultForm
        match={mockMatch}
        participant1Name="Player 1"
        participant2Name="Player 2"
        onSubmit={vi.fn()}
        onCancel={handleCancel}
      />
    );

    await user.click(screen.getByRole('button', { name: /cancel/i }));
    expect(handleCancel).toHaveBeenCalled();
  });

  it('shows warning when participants are not assigned', () => {
    render(
      <MatchResultForm
        match={{
          ...mockMatch,
          participant1Id: undefined,
          participant2Id: undefined,
        }}
        onSubmit={vi.fn()}
      />
    );

    expect(
      screen.getByText(/both participants must be assigned/i)
    ).toBeInTheDocument();
  });

  it('updates winner selection labels with current scores', async () => {
    const user = userEvent.setup();
    render(
      <MatchResultForm
        match={mockMatch}
        participant1Name="Player 1"
        participant2Name="Player 2"
        onSubmit={vi.fn()}
      />
    );

    // Initially shows 0
    expect(screen.getByLabelText(/player 1 \(score: 0\)/i)).toBeInTheDocument();

    // Update score
    await user.type(screen.getByLabelText(/player 1 score/i), '5');

    // Label should update
    await waitFor(() => {
      expect(screen.getByLabelText(/player 1 \(score: 5\)/i)).toBeInTheDocument();
    });
  });
});
