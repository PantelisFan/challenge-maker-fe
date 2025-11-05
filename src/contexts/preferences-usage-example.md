# User Preferences Usage Guide

## Overview

The preferences system provides automatic persistence of user preferences to localStorage with React Context for state management.

## Basic Usage

```tsx
import { usePreferences } from '@/contexts';

function MyComponent() {
  const { preferences, updatePreferences, setPreference } = usePreferences();

  // Access preferences
  const theme = preferences.theme;
  const perPage = preferences.tournamentsPerPage;

  // Update multiple preferences
  const handleSaveSettings = () => {
    updatePreferences({
      theme: 'dark',
      tournamentsPerPage: 50,
      defaultTournamentView: 'list',
    });
  };

  // Update single preference
  const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
    setPreference('theme', newTheme);
  };

  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={handleSaveSettings}>Save Settings</button>
    </div>
  );
}
```

## Available Preferences

```typescript
interface UserPreferences {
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
```

## API Reference

### `usePreferences()`

Returns an object with the following properties:

- **`preferences`**: Current user preferences object
- **`updatePreferences(updates)`**: Update multiple preferences at once
- **`resetPreferences()`**: Reset all preferences to defaults
- **`getPreference(key)`**: Get a specific preference value
- **`setPreference(key, value)`**: Set a specific preference value

## Examples

### Tournament List with Preferences

```tsx
function TournamentList() {
  const { preferences } = usePreferences();
  const { tournamentsPerPage, defaultTournamentView } = preferences;

  const { data } = useTournaments({
    pagination: { page: 1, pageSize: tournamentsPerPage },
  });

  return (
    <div>
      {defaultTournamentView === 'grid' ? (
        <GridView tournaments={data} />
      ) : (
        <ListView tournaments={data} />
      )}
    </div>
  );
}
```

### Settings Page

```tsx
function SettingsPage() {
  const { preferences, updatePreferences, resetPreferences } = usePreferences();

  const handleSubmit = (formData: Partial<UserPreferences>) => {
    updatePreferences(formData);
    toast.success('Settings saved successfully');
  };

  const handleReset = () => {
    resetPreferences();
    toast.info('Settings reset to defaults');
  };

  return (
    <form onSubmit={handleSubmit}>
      <Select
        value={preferences.theme}
        onChange={(e) => updatePreferences({ theme: e.target.value })}
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="system">System</option>
      </Select>
      
      <button type="submit">Save</button>
      <button type="button" onClick={handleReset}>Reset</button>
    </form>
  );
}
```

## Persistence

All preference changes are automatically persisted to localStorage. The preferences are:

- Loaded on app initialization
- Saved immediately when updated
- Synchronized across all components
- Merged with defaults to ensure all keys exist

## Performance

The preferences context is optimized for performance:

- Context value is memoized to prevent unnecessary re-renders
- Updates are batched using React's state updates
- Only components that use `usePreferences()` will re-render on changes
