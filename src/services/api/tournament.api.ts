/**
 * Tournament API service
 */

import { apiClient } from './client';
import type {
  Tournament,
  TournamentSummary,
  CreateTournamentDto,
  UpdateTournamentDto,
  TournamentFilters,
  ApiResponse,
  PaginatedResponse,
  PaginationParams,
} from '@/types';

export const tournamentApi = {
  /**
   * Get all tournaments with optional filters and pagination
   */
  getAll: async (
    filters?: TournamentFilters,
    pagination?: PaginationParams
  ): Promise<PaginatedResponse<Tournament>> => {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Tournament>>>(
      '/tournament',
      {
        params: { ...filters, ...pagination },
      }
    );
    return response.data.data;
  },

  /**
   * Get current user's tournaments (summary view)
   */
  getMyTournaments: async (): Promise<TournamentSummary[]> => {
    const response = await apiClient.get<TournamentSummary[]>(
      '/tournament/user/my-tournaments'
    );
    return response.data;
  },

  /**
   * Get tournament by ID
   */
  getById: async (id: string): Promise<Tournament> => {
    const response = await apiClient.get<Tournament>(
      `/tournament/${id}`
    );
    // API returns tournament directly, not wrapped in ApiResponse
    return response.data;
  },

  /**
   * Create a new tournament
   */
  create: async (data: CreateTournamentDto): Promise<string> => {
    const response = await apiClient.post<{ id: string; name: string; message: string }>(
      '/tournament',
      data
    );
    console.log('API Create Response - Full:', response);
    console.log('API Create Response - Data:', response.data);
    console.log('API Create Response - Tournament ID:', response.data.id);
    // The API returns the tournament object with id, name, and message
    return response.data.id;
  },

  /**
   * Update tournament by ID
   */
  update: async (
    id: string,
    data: UpdateTournamentDto
  ): Promise<Tournament> => {
    const response = await apiClient.patch<ApiResponse<Tournament>>(
      `/tournament/${id}`,
      data
    );
    return response.data.data;
  },

  /**
   * Delete tournament by ID
   */
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/tournament/${id}`);
  },

  /**
   * Start tournament
   */
  start: async (id: string): Promise<Tournament> => {
    const response = await apiClient.post<ApiResponse<Tournament>>(
      `/tournament/${id}/start`
    );
    return response.data.data;
  },

  /**
   * End tournament
   */
  end: async (id: string): Promise<Tournament> => {
    const response = await apiClient.post<ApiResponse<Tournament>>(
      `/tournament/${id}/end`
    );
    return response.data.data;
  },

  /**
   * Register for tournament
   */
  register: async (
    id: string,
    data: { teamId?: string }
  ): Promise<Tournament> => {
    const response = await apiClient.post<ApiResponse<Tournament>>(
      `/tournament/${id}/register`,
      data
    );
    return response.data.data;
  },

  /**
   * Unregister from tournament
   */
  unregister: async (id: string): Promise<Tournament> => {
    const response = await apiClient.post<ApiResponse<Tournament>>(
      `/tournament/${id}/unregister`
    );
    return response.data.data;
  },
};
