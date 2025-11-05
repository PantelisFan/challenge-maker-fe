/**
 * Team API service
 */

import { apiClient } from './client';
import type {
  Team,
  CreateTeamDto,
  UpdateTeamDto,
  AddTeamMemberDto,
  ApiResponse,
  PaginatedResponse,
  PaginationParams,
} from '@/types';

export const teamApi = {
  /**
   * Get all teams with optional pagination
   */
  getAll: async (
    pagination?: PaginationParams
  ): Promise<PaginatedResponse<Team>> => {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Team>>>(
      '/team',
      {
        params: pagination,
      }
    );
    return response.data.data;
  },

  /**
   * Get team by ID
   */
  getById: async (id: string): Promise<Team> => {
    const response = await apiClient.get<ApiResponse<Team>>(`/team/${id}`);
    return response.data.data;
  },

  /**
   * Create a new team
   */
  create: async (data: CreateTeamDto): Promise<Team> => {
    const response = await apiClient.post<ApiResponse<Team>>('/team', data);
    return response.data.data;
  },

  /**
   * Update team by ID
   */
  update: async (id: string, data: UpdateTeamDto): Promise<Team> => {
    const response = await apiClient.patch<ApiResponse<Team>>(
      `/team/${id}`,
      data
    );
    return response.data.data;
  },

  /**
   * Delete team by ID
   */
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/team/${id}`);
  },

  /**
   * Add member to team
   */
  addMember: async (id: string, data: AddTeamMemberDto): Promise<Team> => {
    const response = await apiClient.post<ApiResponse<Team>>(
      `/team/${id}/members`,
      data
    );
    return response.data.data;
  },

  /**
   * Remove member from team
   */
  removeMember: async (id: string, userId: string): Promise<Team> => {
    const response = await apiClient.delete<ApiResponse<Team>>(
      `/team/${id}/members/${userId}`
    );
    return response.data.data;
  },

  /**
   * Search teams by name
   */
  search: async (query: string): Promise<Team[]> => {
    const response = await apiClient.get<ApiResponse<Team[]>>('/team/search', {
      params: { q: query },
    });
    return response.data.data;
  },

  /**
   * Get teams associated with the current user
   */
  getMyTeams: async (): Promise<Team[]> => {
    const response = await apiClient.get<ApiResponse<Team[]>>('/team/user/my-teams');
    return response.data.data;
  },
};
