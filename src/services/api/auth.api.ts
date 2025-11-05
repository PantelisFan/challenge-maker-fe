/**
 * Authentication API service
 */

import { apiClient } from './client';
import { tokenStorage } from '../storage/local-storage';
import type { LoginCredentials, RegisterData, User } from '@/types/user.types';
import type { AuthResponse, RefreshTokenResponse } from '@/types/auth.types';

export const authApi = {
  /**
   * Login with username/email and password
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/login', credentials);
    const { accessToken, ...userData } = response.data;

    // Store token and user data
    tokenStorage.setTokens(accessToken, ''); // No refresh token from this API
    tokenStorage.setUser(JSON.stringify(userData));

    return response.data;
  },

  /**
   * Register a new user
   */
  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/register', data);
    const { accessToken, ...userData } = response.data;

    // Store token and user data
    tokenStorage.setTokens(accessToken, ''); // No refresh token from this API
    tokenStorage.setUser(JSON.stringify(userData));

    return response.data;
  },

  /**
   * Logout current user
   */
  async logout(): Promise<void> {
    try {
      await apiClient.post('/auth/logout');
    } finally {
      // Clear tokens and user data regardless of API response
      tokenStorage.clearAll();
    }
  },

  /**
   * Refresh access token using refresh token
   */
  async refreshToken(): Promise<RefreshTokenResponse> {
    const refreshToken = tokenStorage.getRefreshToken();

    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await apiClient.post<RefreshTokenResponse>('/auth/refresh', {
      refreshToken,
    });

    const { accessToken, refreshToken: newRefreshToken } = response.data;

    // Update stored tokens
    tokenStorage.setTokens(accessToken, newRefreshToken);

    return response.data;
  },

  /**
   * Login with Google OAuth
   */
  async loginWithGoogle(token: string): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/oauth/google', {
      token,
    });

    const { accessToken, ...userData } = response.data;

    // Store token and user data
    tokenStorage.setTokens(accessToken, '');
    tokenStorage.setUser(JSON.stringify(userData));

    return response.data;
  },

  /**
   * Login with Facebook OAuth
   */
  async loginWithFacebook(token: string): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/oauth/facebook', {
      token,
    });

    const { accessToken, ...userData } = response.data;

    // Store token and user data
    tokenStorage.setTokens(accessToken, '');
    tokenStorage.setUser(JSON.stringify(userData));

    return response.data;
  },

  /**
   * Get current user profile
   */
  async getCurrentUser(): Promise<AuthResponse> {
    const response = await apiClient.get<AuthResponse>('/auth/profile');
    return response.data;
  },
};
