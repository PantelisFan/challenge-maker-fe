/**
 * User preferences types
 * Requirements: 17.5
 */

export interface UserPreferences {
  // Display preferences
  theme?: 'light' | 'dark' | 'system';
  
  // Tournament list preferences
  tournamentsPerPage?: number;
  defaultTournamentView?: 'grid' | 'list';
  defaultTournamentSort?: 'name' | 'date' | 'participants';
  
  // Match preferences
  defaultMatchView?: 'bracket' | 'list';
  
  // Notification preferences
  emailNotifications?: boolean;
  pushNotifications?: boolean;
  
  // Other preferences
  language?: string;
  timezone?: string;
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'system',
  tournamentsPerPage: 20,
  defaultTournamentView: 'grid',
  defaultTournamentSort: 'date',
  defaultMatchView: 'bracket',
  emailNotifications: true,
  pushNotifications: true,
  language: 'en',
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
};
