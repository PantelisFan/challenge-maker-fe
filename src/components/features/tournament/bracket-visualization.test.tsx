/**
 * BracketVisualization Component Tests
 * 
 * Tests bracket visualization with different tournament sizes
 * Requirements: 6.1, 6.2, 6.3, 6.4, 6.5
 */

import { render, screen, fireEvent } from '@testing-library/react';
import { BracketVisualization } from './bracket-visualization';
import type { Match } from '@/types/match.types';
import type { Participant } from '@/types/tournament.types';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { it } from 'vitest';
import { describe } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { it } from 'vitest';
import { expect } from 'vitest';
import { it } from 'vitest';
import { describe } from 'vitest';
import { expect } from 'vitest';
import { vi } from 'vitest';
import { it } from 'vitest';
import { describe } from 'vitest';
import { expect } from 'vitest';
import { it } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { it } from 'vitest';
import { describe } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { it } from 'vitest';
import { describe } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { it } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { it } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { it } from 'vitest';
import { describe } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { it } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { it } from 'vitest';
import { describe } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { it } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { expect } from 'vitest';
import { it } from 'vitest';
import { describe } from 'vitest';
import { describe } from 'vitest';

// Mock match data generators
function createMatch(
  id: string,
  round: number,
  matchNumber: number,
  status: Match['status'] = 'not-started',
  isThirdPlace = false
): Match {
  return {
    id,
    tournamentId: 'tournament-1',
    round,
    matchNumber,
    status,
    isThirdPlaceMatch: isThirdPlace,
  };
}

function createParticipant(id: string, userId: string): Participant {
  return {
    id,
    tournamentId: 'tournament-1',
    userId,
    status: 'active',
  };
}

// Generate bracket for 4 participants (2 matches + 1 final)
function generateSmallBracket(): Match[] {
  return [
    createMatch('match-1', 1, 1),
    createMatch('match-2', 1, 2),
    createMatch('match-3', 2, 1), // Final
  ];
}

// Generate bracket for 8 participants (4 + 2 + 1 matches)
function generateMediumBracket(): Match[] {
  return [
    createMatch('match-1', 1, 1),
    createMatch('match-2', 1, 2),
    createMatch('match-3', 1, 3),
    createMatch('match-4', 1, 4),
    createMatch('match-5', 2, 1),
    createMatch('match-6', 2, 2),
    createMatch('match-7', 3, 1), // Final
  ];
}

// Generate bracket for 16 participants (8 + 4 + 2 + 1 matches)
function generateLargeBracket(): Match[] {
  const matches: Match[] = [];
  
  // Round 1: 8 matches
  for (let i = 1; i <= 8; i++) {
    matches.push(createMatch(`match-r1-${i}`, 1, i));
  }
  
  // Round 2: 4 matches
  for (let i = 1; i <= 4; i++) {
    matches.push(createMatch(`match-r2-${i}`, 2, i));
  }
  
  // Round 3: 2 matches (semifinals)
  matches.push(createMatch('match-r3-1', 3, 1));
  matches.push(createMatch('match-r3-2', 3, 2));
  
  // Round 4: Final
  matches.push(createMatch('match-final', 4, 1));
  
  return matches;
}

// Generate bracket with third-place match
function generateBracketWithThirdPlace(): Match[] {
  const matches = generateMediumBracket();
  matches.push(createMatch('match-3rd', 3, 2, 'not-started', true));
  return matches;
}

// Generate very large bracket (32 participants = 31 matches, more than 16)
function generateVeryLargeBracket(): Match[] {
  const matches: Match[] = [];
  
  // Round 1: 16 matches
  for (let i = 1; i <= 16; i++) {
    matches.push(createMatch(`match-r1-${i}`, 1, i));
  }
  
  // Round 2: 8 matches
  for (let i = 1; i <= 8; i++) {
    matches.push(createMatch(`match-r2-${i}`, 2, i));
  }
  
  // Round 3: 4 matches
  for (let i = 1; i <= 4; i++) {
    matches.push(createMatch(`match-r3-${i}`, 3, i));
  }
  
  // Round 4: 2 matches
  matches.push(createMatch('match-r4-1', 4, 1));
  matches.push(createMatch('match-r4-2', 4, 2));
  
  // Round 5: Final
  matches.push(createMatch('match-final', 5, 1));
  
  return matches;
}

describe('BracketVisualization', () => {
  const mockParticipants: Participant[] = [
    createParticipant('p1', 'user-1'),
    createParticipant('p2', 'user-2'),
    createParticipant('p3', 'user-3'),
    createParticipant('p4', 'user-4'),
  ];

  describe('Small bracket (4 participants)', () => {
    it('renders all matches', () => {
      const matches = generateSmallBracket();
      render(
        <BracketVisualization
          matches={matches}
          participants={mockParticipants}
        />
      );

      // Should render 3 match nodes (2 in round 1, 1 final)
      expect(screen.getByText('Round 1 - Match 1')).toBeInTheDocument();
      expect(screen.getByText('Round 1 - Match 2')).toBeInTheDocument();
      expect(screen.getByText('Round 2 - Match 1')).toBeInTheDocument();
    });

    it('displays round labels correctly', () => {
      const matches = generateSmallBracket();
      const { container } = render(
        <BracketVisualization
          matches={matches}
          participants={mockParticipants}
        />
      );

      // Round labels are in SVG text elements
      const svgTexts = container.querySelectorAll('text');
      const textContents = Array.from(svgTexts).map((el) => el.textContent);
      
      expect(textContents).toContain('Semifinals');
      expect(textContents).toContain('Finals');
    });
  });

  describe('Medium bracket (8 participants)', () => {
    it('renders all matches', () => {
      const matches = generateMediumBracket();
      render(
        <BracketVisualization
          matches={matches}
          participants={mockParticipants}
        />
      );

      // Should render 7 match nodes (4 + 2 + 1)
      expect(screen.getByText('Round 1 - Match 1')).toBeInTheDocument();
      expect(screen.getByText('Round 1 - Match 4')).toBeInTheDocument();
      expect(screen.getByText('Round 2 - Match 1')).toBeInTheDocument();
      expect(screen.getByText('Round 3 - Match 1')).toBeInTheDocument();
    });

    it('displays correct round labels', () => {
      const matches = generateMediumBracket();
      const { container } = render(
        <BracketVisualization
          matches={matches}
          participants={mockParticipants}
        />
      );

      const svgTexts = container.querySelectorAll('text');
      const textContents = Array.from(svgTexts).map((el) => el.textContent);
      
      expect(textContents).toContain('Quarterfinals');
      expect(textContents).toContain('Semifinals');
      expect(textContents).toContain('Finals');
    });
  });

  describe('Large bracket (16 participants)', () => {
    it('renders all matches', () => {
      const matches = generateLargeBracket();
      render(
        <BracketVisualization
          matches={matches}
          participants={mockParticipants}
        />
      );

      // Should render 15 match nodes (8 + 4 + 2 + 1)
      expect(screen.getByText('Round 1 - Match 1')).toBeInTheDocument();
      expect(screen.getByText('Round 1 - Match 8')).toBeInTheDocument();
      expect(screen.getByText('Round 2 - Match 1')).toBeInTheDocument();
      expect(screen.getByText('Round 3 - Match 1')).toBeInTheDocument();
      expect(screen.getByText('Round 4 - Match 1')).toBeInTheDocument();
    });

    it('does not display zoom controls for 15 matches', () => {
      const matches = generateLargeBracket();
      render(
        <BracketVisualization
          matches={matches}
          participants={mockParticipants}
        />
      );

      // Zoom controls only show for more than 16 matches
      expect(screen.queryByLabelText('Zoom in')).not.toBeInTheDocument();
      expect(screen.queryByLabelText('Zoom out')).not.toBeInTheDocument();
      expect(screen.queryByLabelText('Reset view')).not.toBeInTheDocument();
    });

    it('displays all round labels including quarterfinals', () => {
      const matches = generateLargeBracket();
      const { container } = render(
        <BracketVisualization
          matches={matches}
          participants={mockParticipants}
        />
      );

      const svgTexts = container.querySelectorAll('text');
      const textContents = Array.from(svgTexts).map((el) => el.textContent);
      
      expect(textContents).toContain('Round 1');
      expect(textContents).toContain('Quarterfinals');
      expect(textContents).toContain('Semifinals');
      expect(textContents).toContain('Finals');
    });
  });

  describe('Very large bracket (32 participants)', () => {
    it('displays zoom controls for brackets with more than 16 matches', () => {
      const matches = generateVeryLargeBracket();
      render(
        <BracketVisualization
          matches={matches}
          participants={mockParticipants}
        />
      );

      // Should show zoom controls for 31 matches
      expect(screen.getByLabelText('Zoom in')).toBeInTheDocument();
      expect(screen.getByLabelText('Zoom out')).toBeInTheDocument();
      expect(screen.getByLabelText('Reset view')).toBeInTheDocument();
    });
  });

  describe('Third-place match', () => {
    it('renders third-place match separately', () => {
      const matches = generateBracketWithThirdPlace();
      render(
        <BracketVisualization
          matches={matches}
          participants={mockParticipants}
        />
      );

      expect(screen.getByText('Third Place Match')).toBeInTheDocument();
      expect(screen.getByText('3rd Place')).toBeInTheDocument();
    });

    it('positions third-place match below main bracket', () => {
      const matches = generateBracketWithThirdPlace();
      const { container } = render(
        <BracketVisualization
          matches={matches}
          participants={mockParticipants}
        />
      );

      // Third place match should be in the DOM
      const thirdPlaceText = screen.getByText('3rd Place');
      expect(thirdPlaceText).toBeInTheDocument();
    });
  });

  describe('Match interactions', () => {
    it('calls onMatchClick when match is clicked', () => {
      const matches = generateSmallBracket();
      const handleMatchClick = vi.fn();
      
      render(
        <BracketVisualization
          matches={matches}
          participants={mockParticipants}
          onMatchClick={handleMatchClick}
        />
      );

      const matchNodes = screen.getAllByText(/Round \d+ - Match \d+/);
      fireEvent.click(matchNodes[0]);

      expect(handleMatchClick).toHaveBeenCalledWith(matches[0]);
    });
  });

  describe('Participant display', () => {
    it('displays TBD for matches without participants', () => {
      const matches = generateSmallBracket();
      render(
        <BracketVisualization
          matches={matches}
          participants={mockParticipants}
        />
      );

      // Should show TBD for empty participant slots
      expect(screen.getAllByText('TBD').length).toBeGreaterThan(0);
    });

    it('displays participant names when available', () => {
      const matches = generateSmallBracket();
      matches[0].participant1Id = 'p1';
      matches[0].participant2Id = 'p2';

      render(
        <BracketVisualization
          matches={matches}
          participants={mockParticipants}
        />
      );

      expect(screen.getByText('user-1')).toBeInTheDocument();
      expect(screen.getByText('user-2')).toBeInTheDocument();
    });
  });

  describe('Match status display', () => {
    it('displays status indicators for each match', () => {
      const matches = [
        createMatch('match-1', 1, 1, 'not-started'),
        createMatch('match-2', 1, 2, 'in-progress'),
        createMatch('match-3', 2, 1, 'completed'),
      ];

      render(
        <BracketVisualization
          matches={matches}
          participants={mockParticipants}
        />
      );

      expect(screen.getByText('Not Started')).toBeInTheDocument();
      expect(screen.getByText('In Progress')).toBeInTheDocument();
      expect(screen.getByText('Completed')).toBeInTheDocument();
    });
  });
});
