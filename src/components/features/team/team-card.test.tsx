/**
 * Tests for TeamCard component
 * Requirements: 8.5, 20.2
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TeamCard } from './team-card';
import type { Team } from '@/types';

describe('TeamCard', () => {
  const mockTeam: Team = {
    id: '1',
    name: 'Test Team',
    bio: 'This is a test team',
    avatar: 'https://example.com/avatar.jpg',
    members: [
      { userId: 'user1', role: 'admin', joinedAt: '2024-01-01' },
      { userId: 'user2', role: 'member', joinedAt: '2024-01-02' },
      { userId: 'user3', role: 'member', joinedAt: '2024-01-03' },
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  };

  it('renders team information correctly', () => {
    render(<TeamCard team={mockTeam} />);

    expect(screen.getByText('Test Team')).toBeInTheDocument();
    expect(screen.getByText('This is a test team')).toBeInTheDocument();
    expect(screen.getByText('3 members')).toBeInTheDocument();
    expect(screen.getByText('1 admin')).toBeInTheDocument();
  });

  it('displays correct member count', () => {
    render(<TeamCard team={mockTeam} />);

    expect(screen.getByText('3 members')).toBeInTheDocument();
  });

  it('displays correct admin count', () => {
    render(<TeamCard team={mockTeam} />);

    expect(screen.getByText('1 admin')).toBeInTheDocument();
  });

  it('displays multiple admins correctly', () => {
    const teamWithMultipleAdmins: Team = {
      ...mockTeam,
      members: [
        { userId: 'user1', role: 'admin', joinedAt: '2024-01-01' },
        { userId: 'user2', role: 'admin', joinedAt: '2024-01-02' },
        { userId: 'user3', role: 'member', joinedAt: '2024-01-03' },
      ],
    };

    render(<TeamCard team={teamWithMultipleAdmins} />);

    expect(screen.getByText('2 admins')).toBeInTheDocument();
  });

  it('calls onClick when card is clicked', () => {
    const handleClick = vi.fn();
    render(<TeamCard team={mockTeam} onClick={handleClick} />);

    const card = screen.getByRole('button');
    fireEvent.click(card);

    expect(handleClick).toHaveBeenCalledWith(mockTeam);
  });

  it('renders without bio', () => {
    const teamWithoutBio: Team = {
      ...mockTeam,
      bio: undefined,
    };

    render(<TeamCard team={teamWithoutBio} />);

    expect(screen.getByText('Test Team')).toBeInTheDocument();
    expect(screen.queryByText('This is a test team')).not.toBeInTheDocument();
  });

  it('displays avatar with team name initial', () => {
    render(<TeamCard team={mockTeam} />);

    const avatar = screen.getByAltText('Test Team avatar');
    expect(avatar).toBeInTheDocument();
  });

  it('displays creation date', () => {
    render(<TeamCard team={mockTeam} />);

    expect(screen.getByText(/Created/)).toBeInTheDocument();
  });
});
