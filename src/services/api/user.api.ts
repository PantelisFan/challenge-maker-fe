/**
 * User API service
 */

import { apiClient } from './client';
import type {
  User,
  UpdateUserData,
  ChangePasswordData,
  ApiResponse,
} from '@/types';

export const userApi = {
  /**
   * Get user by ID
   */
  getById: async (id: string): Promise<User> => {
    const response = await apiClient.get<ApiResponse<User>>(`/user/${id}`);
    return response.data.data;
  },

  /**
   * Update user profile
   */
  update: async (id: string, data: UpdateUserData): Promise<User> => {
    const response = await apiClient.patch<ApiResponse<User>>(
      `/user/${id}`,
      data
    );
    return response.data.data;
  },

  /**
   * Change user password
   */
  changePassword: async (
    id: string,
    data: ChangePasswordData
  ): Promise<void> => {
    await apiClient.post(`/user/${id}/change-password`, data);
  },

  /**
   * Upload user avatar
   */
  uploadAvatar: async (id: string, file: File): Promise<User> => {
    const formData = new FormData();
    formData.append('avatar', file);

    const response = await apiClient.post<ApiResponse<User>>(
      `/user/${id}/avatar`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data.data;
  },

  /**
   * Search users by username or name
   */
  search: async (query: string): Promise<User[]> => {
    const response = await apiClient.get<ApiResponse<User[]>>('/user/search', {
      params: { q: query },
    });
    return response.data.data;
  },
};
