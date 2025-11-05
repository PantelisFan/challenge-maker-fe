/**
 * Team-related type definitions
 */

export type TeamMemberRole = 'admin' | 'member';

export interface TeamMember {
  userId: string;
  role: TeamMemberRole;
  joinedAt: string;
}

export interface Team {
  id: string;
  teamName: string;
  description?: string;
  ownerId: string;
  adminIds: string[];
  memberIds: string[];
  createdAt: string;
  updatedAt: string;
}

// Legacy interface for backward compatibility
export interface TeamWithMembers extends Team {
  members: TeamMember[];
}

export interface CreateTeamDto {
  teamName: string;
  description?: string;
  memberIds: string[];
  adminIds: string[];
}

export interface UpdateTeamDto {
  teamName?: string;
  description?: string;
}

export interface AddTeamMemberDto {
  userId: string;
  role: TeamMemberRole;
}

export interface TeamFormData {
  name: string;
  bio?: string;
  memberIds: string[];
  adminIds: string[];
}
