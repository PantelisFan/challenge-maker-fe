/**
 * Local storage utilities for token management and user preferences
 * Requirements: 17.5
 */

import type { UserPreferences } from '@/types/preferences.types';
import { DEFAULT_PREFERENCES } from '@/types/preferences.types';

const ACCESS_TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';
const USER_KEY = 'user';
const PREFERENCES_KEY = 'userPreferences';

export const tokenStorage = {
  /**
   * Get access token from localStorage
   */
  getAccessToken(): string | null {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  },

  /**
   * Set access token in localStorage
   */
  setAccessToken(token: string): void {
    localStorage.setItem(ACCESS_TOKEN_KEY, token);
  },

  /**
   * Get refresh token from localStorage
   */
  getRefreshToken(): string | null {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  },

  /**
   * Set refresh token in localStorage
   */
  setRefreshToken(token: string): void {
    localStorage.setItem(REFRESH_TOKEN_KEY, token);
  },

  /**
   * Set both access and refresh tokens
   */
  setTokens(accessToken: string, refreshToken: string): void {
    this.setAccessToken(accessToken);
    this.setRefreshToken(refreshToken);
  },

  /**
   * Clear all authentication tokens
   */
  clearTokens(): void {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  },

  /**
   * Get stored user data
   */
  getUser(): string | null {
    return localStorage.getItem(USER_KEY);
  },

  /**
   * Set user data in localStorage
   */
  setUser(user: string): void {
    localStorage.setItem(USER_KEY, user);
  },

  /**
   * Clear user data
   */
  clearUser(): void {
    localStorage.removeItem(USER_KEY);
  },

  /**
   * Clear all authentication data
   */
  clearAll(): void {
    this.clearTokens();
    this.clearUser();
  },
};

/**
 * User preferences storage utilities
 * Requirements: 17.5
 */
export const preferencesStorage = {
  /**
   * Get user preferences from localStorage
   * Returns default preferences if none are stored
   */
  getPreferences(): UserPreferences {
    try {
      const stored = localStorage.getItem(PREFERENCES_KEY);
      if (!stored) {
        return DEFAULT_PREFERENCES;
      }
      const parsed = JSON.parse(stored) as UserPreferences;
      // Merge with defaults to ensure all keys exist
      return { ...DEFAULT_PREFERENCES, ...parsed };
    } catch (error) {
      console.error('Failed to parse user preferences:', error);
      return DEFAULT_PREFERENCES;
    }
  },

  /**
   * Set user preferences in localStorage
   */
  setPreferences(preferences: UserPreferences): void {
    try {
      localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
    } catch (error) {
      console.error('Failed to save user preferences:', error);
    }
  },

  /**
   * Update specific preference values
   */
  updatePreferences(updates: Partial<UserPreferences>): UserPreferences {
    const current = this.getPreferences();
    const updated = { ...current, ...updates };
    this.setPreferences(updated);
    return updated;
  },

  /**
   * Clear user preferences (reset to defaults)
   */
  clearPreferences(): void {
    localStorage.removeItem(PREFERENCES_KEY);
  },

  /**
   * Get a specific preference value
   */
  getPreference<K extends keyof UserPreferences>(key: K): UserPreferences[K] {
    const preferences = this.getPreferences();
    return preferences[key];
  },

  /**
   * Set a specific preference value
   */
  setPreference<K extends keyof UserPreferences>(
    key: K,
    value: UserPreferences[K]
  ): void {
    this.updatePreferences({ [key]: value } as Partial<UserPreferences>);
  },
};
