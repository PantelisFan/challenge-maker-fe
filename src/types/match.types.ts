/**
 * Match-related type definitions
 */

export type MatchStatus = 'not-started' | 'in-progress' | 'completed';

export interface Match {
  id: string;
  tournamentId: string;
  round: number;
  matchNumber: number;
  participant1Id?: string;
  participant2Id?: string;
  participant1Score?: number;
  participant2Score?: number;
  winnerId?: string;
  status: MatchStatus;
  scheduledTime?: string;
  completedAt?: string;
  nextMatchId?: string;
  isThirdPlaceMatch: boolean;
}

export interface MatchResult {
  participant1Score: number;
  participant2Score: number;
  winnerId: string;
}

export interface ReportMatchResultDto {
  participant1Score: number;
  participant2Score: number;
  winnerId: string;
}

export interface MatchFilters {
  status?: MatchStatus;
  round?: number;
  participantId?: string;
}
