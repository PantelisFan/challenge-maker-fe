/**
 * Match permission utilities
 * 
 * Helper functions to check user permissions for match operations.
 * 
 * Requirements: 7.1
 */

import type { Match } from '@/types/match.types';
import type { User } from '@/types/user.types';
import type { Tournament } from '@/types/tournament.types';

/**
 * Check if a user can report results for a match
 * 
 * A user can report results if they are:
 * - An admin
 * - The tournament creator
 * - A participant in the match (individual or team member)
 * 
 * @param user - The current user
 * @param match - The match to check permissions for
 * @param tournament - The tournament the match belongs to
 * @param userTeamIds - Array of team IDs the user is a member of
 * @returns true if the user can report results, false otherwise
 */
export function canReportMatchResult(
  user: User | null,
  match: Match,
  tournament?: Tournament,
  userTeamIds: string[] = []
): boolean {
  if (!user) {
    return false;
  }

  // Admins can always report results
  if (user.role === 'admin') {
    return true;
  }

  // Tournament creator can report results
  if (tournament && tournament.createdBy === user.id) {
    return true;
  }

  // Check if user is a participant in the match
  const isParticipant1 = match.participant1Id === user.id;
  const isParticipant2 = match.participant2Id === user.id;

  if (isParticipant1 || isParticipant2) {
    return true;
  }

  // Check if user is a member of a team participating in the match
  if (tournament?.isTeamGame && userTeamIds.length > 0) {
    const isTeamParticipant1 = userTeamIds.includes(match.participant1Id || '');
    const isTeamParticipant2 = userTeamIds.includes(match.participant2Id || '');

    if (isTeamParticipant1 || isTeamParticipant2) {
      return true;
    }
  }

  return false;
}

/**
 * Check if a user can view match details
 * 
 * All authenticated users can view match details.
 * 
 * @param user - The current user
 * @returns true if the user can view match details, false otherwise
 */
export function canViewMatchDetails(user: User | null): boolean {
  return !!user;
}

/**
 * Check if a user can edit/update match results
 * 
 * Same permissions as reporting results, but only for completed matches.
 * 
 * @param user - The current user
 * @param match - The match to check permissions for
 * @param tournament - The tournament the match belongs to
 * @param userTeamIds - Array of team IDs the user is a member of
 * @returns true if the user can edit results, false otherwise
 */
export function canEditMatchResult(
  user: User | null,
  match: Match,
  tournament?: Tournament,
  userTeamIds: string[] = []
): boolean {
  if (match.status !== 'completed') {
    return false;
  }

  return canReportMatchResult(user, match, tournament, userTeamIds);
}

/**
 * Get permission error message
 * 
 * @param user - The current user
 * @returns Appropriate error message based on user state
 */
export function getPermissionErrorMessage(user: User | null): string {
  if (!user) {
    return 'You must be logged in to report match results.';
  }

  return 'You do not have permission to report results for this match.';
}
