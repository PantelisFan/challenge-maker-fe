/**
 * Tests for PreferencesContext
 * Requirements: 17.5
 */

import { renderHook, act } from '@testing-library/react';
import { PreferencesProvider, usePreferences } from './preferences-context';
import { preferencesStorage } from '@/services/storage/local-storage';
import { DEFAULT_PREFERENCES } from '@/types/preferences.types';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('PreferencesContext', () => {
  beforeEach(() => {
    localStorageMock.clear();
  });

  it('initializes with default preferences', () => {
    const { result } = renderHook(() => usePreferences(), {
      wrapper: PreferencesProvider,
    });

    expect(result.current.preferences).toEqual(DEFAULT_PREFERENCES);
  });

  it('updates preferences and persists to localStorage', () => {
    const { result } = renderHook(() => usePreferences(), {
      wrapper: PreferencesProvider,
    });

    act(() => {
      result.current.updatePreferences({ theme: 'dark', tournamentsPerPage: 50 });
    });

    expect(result.current.preferences.theme).toBe('dark');
    expect(result.current.preferences.tournamentsPerPage).toBe(50);

    // Verify persistence
    const stored = preferencesStorage.getPreferences();
    expect(stored.theme).toBe('dark');
    expect(stored.tournamentsPerPage).toBe(50);
  });

  it('sets a single preference', () => {
    const { result } = renderHook(() => usePreferences(), {
      wrapper: PreferencesProvider,
    });

    act(() => {
      result.current.setPreference('defaultTournamentView', 'list');
    });

    expect(result.current.preferences.defaultTournamentView).toBe('list');
  });

  it('gets a specific preference', () => {
    const { result } = renderHook(() => usePreferences(), {
      wrapper: PreferencesProvider,
    });

    act(() => {
      result.current.updatePreferences({ tournamentsPerPage: 30 });
    });

    const value = result.current.getPreference('tournamentsPerPage');
    expect(value).toBe(30);
  });

  it('resets preferences to defaults', () => {
    const { result } = renderHook(() => usePreferences(), {
      wrapper: PreferencesProvider,
    });

    act(() => {
      result.current.updatePreferences({ theme: 'dark', tournamentsPerPage: 50 });
    });

    expect(result.current.preferences.theme).toBe('dark');

    act(() => {
      result.current.resetPreferences();
    });

    expect(result.current.preferences).toEqual(DEFAULT_PREFERENCES);
  });

  it('loads preferences from localStorage on mount', () => {
    // Pre-populate localStorage
    preferencesStorage.setPreferences({
      ...DEFAULT_PREFERENCES,
      theme: 'dark',
      tournamentsPerPage: 100,
    });

    const { result } = renderHook(() => usePreferences(), {
      wrapper: PreferencesProvider,
    });

    expect(result.current.preferences.theme).toBe('dark');
    expect(result.current.preferences.tournamentsPerPage).toBe(100);
  });

  it('throws error when used outside provider', () => {
    // Suppress console.error for this test
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      renderHook(() => usePreferences());
    }).toThrow('usePreferences must be used within a PreferencesProvider');

    consoleSpy.mockRestore();
  });
});
