/**
 * Tournament-related type definitions
 */

export type TournamentFormat =
  | 'single-elimination'
  | 'double-elimination'
  | 'round-robin'
  | 'swiss';

export type TournamentStatus =
  | 'draft'
  | 'open'
  | 'active'
  | 'completed'
  | 'cancelled';

export type SeedingMethod = 'random' | 'manual' | 'ranked';

export interface Tournament {
  id: string;
  name: string;
  description?: string;
  format: TournamentFormat;
  status?: TournamentStatus;
  maxParticipants: number;
  isTeamGame: boolean; // API returns isTeamGame, not isTeamBased
  hasThirdPlaceMatch: boolean;
  seedingType: SeedingMethod; // API returns seedingType, not seedingMethod
  registrationStartDate: string;
  registrationEndDate: string;
  startTime: string | null; // API returns startTime, not startDate
  endTime?: string | null; // API returns endTime, not endDate
  createdBy?: string;
  participants?: Participant[];
  createdAt?: string;
  updatedAt?: string;
  // Additional fields from API
  isRunning: boolean;
  isSeeded: boolean;
  rounds: number;
  categoryId?: string | null;
  sponsorId?: string | null;
  registrationCutoffDate?: string | null;
  registrationFee?: number | null;
  maxTeams?: number | null;
  maxTeamsPerUser?: number | null;
  rootMatch?: string | null;
  deletedAt?: string | null;
}

export type ParticipantStatus = 'registered' | 'active' | 'eliminated' | 'winner';

export interface Participant {
  id: string;
  tournamentId: string;
  userId?: string;
  teamId?: string;
  seed?: number;
  status: ParticipantStatus;
}

export interface CreateTournamentDto {
  name: string;
  description?: string;
  format: TournamentFormat;
  maxParticipants: number;
  isTeamGame: boolean; // API expects isTeamGame
  hasThirdPlaceMatch: boolean;
  seedingType: SeedingMethod; // API expects seedingType
  registrationStartDate: string;
  registrationEndDate: string;
  startTime: string; // API expects startTime
}

export interface UpdateTournamentDto {
  name?: string;
  description?: string;
  maxParticipants?: number;
  registrationStartDate?: string;
  registrationEndDate?: string;
  startDate?: string;
}

export interface TournamentFormData {
  name: string;
  description?: string;
  format: TournamentFormat;
  maxParticipants: number;
  isTeamGame: boolean; // Match API naming
  hasThirdPlaceMatch: boolean;
  seedingType: SeedingMethod; // Match API naming
  registrationStartDate: Date;
  registrationEndDate: Date;
  startTime: Date; // Match API naming
}

export interface TournamentFilters {
  status?: TournamentStatus;
  format?: TournamentFormat;
  search?: string;
  startDate?: string;
  endDate?: string;
}

export interface TournamentSummary {
  id: string;
  name: string;
  description?: string;
  startTime?: string;
  endTime?: string;
  registrationEndDate?: string;
  isRunning: boolean;
  participantCount: number;
  maxParticipants?: number;
  isTeamGame: boolean;
  format: string;
}
