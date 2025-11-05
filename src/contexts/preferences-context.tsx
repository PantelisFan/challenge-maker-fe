/**
 * User Preferences Context and Provider
 * Requirements: 17.5
 * 
 * Provides user preferences with automatic persistence to localStorage
 * All preference changes are immediately saved and synchronized across components
 */

import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import type { ReactNode } from 'react';
import { preferencesStorage } from '@/services/storage/local-storage';
import type { UserPreferences } from '@/types/preferences.types';

interface PreferencesContextValue {
  preferences: UserPreferences;
  updatePreferences: (updates: Partial<UserPreferences>) => void;
  resetPreferences: () => void;
  getPreference: <K extends keyof UserPreferences>(key: K) => UserPreferences[K];
  setPreference: <K extends keyof UserPreferences>(
    key: K,
    value: UserPreferences[K]
  ) => void;
}

const PreferencesContext = createContext<PreferencesContextValue | undefined>(undefined);

interface PreferencesProviderProps {
  children: ReactNode;
}

export function PreferencesProvider({ children }: PreferencesProviderProps) {
  // Initialize preferences from localStorage
  const [preferences, setPreferences] = useState<UserPreferences>(() =>
    preferencesStorage.getPreferences()
  );

  /**
   * Update multiple preferences at once
   * Automatically persists to localStorage
   */
  const updatePreferences = useCallback((updates: Partial<UserPreferences>) => {
    setPreferences((current) => {
      const updated = { ...current, ...updates };
      preferencesStorage.setPreferences(updated);
      return updated;
    });
  }, []);

  /**
   * Reset preferences to defaults
   */
  const resetPreferences = useCallback(() => {
    preferencesStorage.clearPreferences();
    setPreferences(preferencesStorage.getPreferences());
  }, []);

  /**
   * Get a specific preference value
   */
  const getPreference = useCallback(
    <K extends keyof UserPreferences>(key: K): UserPreferences[K] => {
      return preferences[key];
    },
    [preferences]
  );

  /**
   * Set a specific preference value
   */
  const setPreference = useCallback(
    <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => {
      updatePreferences({ [key]: value } as Partial<UserPreferences>);
    },
    [updatePreferences]
  );

  // Memoize context value to prevent unnecessary re-renders
  const value: PreferencesContextValue = useMemo(
    () => ({
      preferences,
      updatePreferences,
      resetPreferences,
      getPreference,
      setPreference,
    }),
    [preferences, updatePreferences, resetPreferences, getPreference, setPreference]
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

/**
 * Custom hook to access user preferences
 * 
 * @example
 * const { preferences, updatePreferences } = usePreferences();
 * 
 * // Update multiple preferences
 * updatePreferences({ theme: 'dark', tournamentsPerPage: 50 });
 * 
 * // Update single preference
 * setPreference('theme', 'dark');
 */
export function usePreferences(): PreferencesContextValue {
  const context = useContext(PreferencesContext);

  if (context === undefined) {
    throw new Error('usePreferences must be used within a PreferencesProvider');
  }

  return context;
}
