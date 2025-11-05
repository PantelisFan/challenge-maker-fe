/**
 * Match API service
 */

import { apiClient } from './client';
import type {
  Match,
  ReportMatchResultDto,
  MatchFilters,
  ApiResponse,
  PaginatedResponse,
  PaginationParams,
} from '@/types';

export const matchApi = {
  /**
   * Get all matches with optional filters and pagination
   */
  getAll: async (
    filters?: MatchFilters,
    pagination?: PaginationParams
  ): Promise<PaginatedResponse<Match>> => {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Match>>>(
      '/match',
      {
        params: { ...filters, ...pagination },
      }
    );
    return response.data.data;
  },

  /**
   * Get matches by tournament ID
   */
  getByTournamentId: async (
    tournamentId: string,
    filters?: MatchFilters
  ): Promise<Match[]> => {
    const response = await apiClient.get<ApiResponse<Match[]>>(
      `/tournament/${tournamentId}/matches`,
      {
        params: filters,
      }
    );
    return response.data.data;
  },

  /**
   * Get match by ID
   */
  getById: async (id: string): Promise<Match> => {
    const response = await apiClient.get<ApiResponse<Match>>(`/match/${id}`);
    return response.data.data;
  },

  /**
   * Report match result
   */
  reportResult: async (
    id: string,
    data: ReportMatchResultDto
  ): Promise<Match> => {
    const response = await apiClient.post<ApiResponse<Match>>(
      `/match/${id}/result`,
      data
    );
    return response.data.data;
  },

  /**
   * Update match result
   */
  updateResult: async (
    id: string,
    data: ReportMatchResultDto
  ): Promise<Match> => {
    const response = await apiClient.patch<ApiResponse<Match>>(
      `/match/${id}/result`,
      data
    );
    return response.data.data;
  },
};
