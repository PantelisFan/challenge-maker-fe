/**
 * Authentication-related type definitions
 */

import type { User } from './user.types';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  id: string;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: 'admin' | 'user';
  authProvider: 'local' | 'facebook' | 'google' | 'twitter' | 'github';
  accessToken: string;
  createdAt?: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
}

export interface OAuthProvider {
  provider: 'google' | 'facebook';
  token: string;
}
