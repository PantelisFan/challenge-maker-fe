# Search and Filter Utilities

This directory contains utilities for implementing search and filter functionality across the application.

## Utilities

### `highlight-text.ts`

Utilities for highlighting search matches in text.

**Functions:**
- `getHighlightedParts(text: string, query: string)` - Splits text into parts with match indicators
- `escapeRegExp(str: string)` - Escapes special regex characters

**Example:**
```typescript
import { getHighlightedParts } from '@/utils/highlight-text';

const parts = getHighlightedParts('Hello World', 'world');
// Returns: [
//   { text: 'Hello ', isMatch: false },
//   { text: 'World', isMatch: true }
// ]
```

### `filter-utils.ts`

Utilities for combining and applying multiple filters with AND logic.

**Functions:**
- `combineFilters<T>(predicates)` - Combines multiple filter predicates with AND logic
- `createTextSearchFilter<T>(query, getSearchableText)` - Creates a text search filter
- `createValueFilter<T, V>(filterValue, getValue)` - Creates an exact value filter
- `createDateRangeFilter<T>(startDate, endDate, getDate)` - Creates a date range filter
- `createCustomFilter<T, V>(filterValue, predicate)` - Creates a custom filter
- `applyFilters<T>(items, filters)` - Applies multiple filters to an array

**Example:**
```typescript
import {
  createTextSearchFilter,
  createValueFilter,
  applyFilters,
} from '@/utils/filter-utils';

const filters = [
  createTextSearchFilter('tournament', (item) => [item.name, item.description]),
  createValueFilter('active', (item) => item.status),
];

const filtered = applyFilters(tournaments, filters);
```

## Hooks

### `useSearch`

Hook for managing search state with debouncing.

**Returns:**
- `searchQuery` - Current search query
- `debouncedSearchQuery` - Debounced search query (300ms default)
- `setSearchQuery` - Function to update search query
- `clearSearch` - Function to clear search
- `isSearching` - Boolean indicating if debounce is in progress

**Example:**
```typescript
import { useSearch } from '@/hooks/use-search';

function SearchComponent() {
  const { searchQuery, debouncedSearchQuery, setSearchQuery, clearSearch } = useSearch();

  // Use debouncedSearchQuery for filtering
  const filtered = items.filter(item =>
    item.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
  );

  return (
    <TextField
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
    />
  );
}
```

### `useFilters`

Hook for managing multiple filter states.

**Returns:**
- `filters` - Current filter state object
- `setFilter(key, value)` - Set a single filter
- `setFilters(filters)` - Set multiple filters
- `clearFilters()` - Clear all filters
- `clearFilter(key)` - Clear a single filter
- `hasActiveFilters` - Boolean indicating if any filters are active
- `activeFilterCount` - Number of active filters

**Example:**
```typescript
import { useFilters } from '@/hooks/use-filters';

interface TournamentFilters {
  search: string;
  status: string;
  format: string;
}

function FilterComponent() {
  const {
    filters,
    setFilter,
    clearFilters,
    hasActiveFilters,
  } = useFilters<TournamentFilters>({
    initialFilters: { search: '', status: '', format: '' },
  });

  return (
    <>
      <TextField
        value={filters.search}
        onChange={(e) => setFilter('search', e.target.value)}
      />
      {hasActiveFilters && (
        <Button onClick={clearFilters}>Clear Filters</Button>
      )}
    </>
  );
}
```

## Components

### `HighlightedText`

Component for displaying text with search matches highlighted.

**Props:**
- `text: string` - Text to display
- `query: string` - Search query to highlight
- `highlightColor?: string` - Color for highlighted text (default: 'primary.main')
- `highlightBgColor?: string` - Background color for highlights (default: 'primary.light')

**Example:**
```typescript
import { HighlightedText } from '@/components/common';

<HighlightedText
  text="Tournament Championship"
  query="champion"
/>
```

### `EmptyState`

Component for displaying empty state with suggestions.

**Props:**
- `title: string` - Main title
- `description?: string` - Description text
- `icon?: ReactNode` - Custom icon
- `iconType?: 'search' | 'inbox' | 'filter'` - Default icon type
- `suggestions?: string[]` - List of suggestions
- `action?: { label: string; onClick: () => void }` - Primary action
- `secondaryAction?: { label: string; onClick: () => void }` - Secondary action

**Example:**
```typescript
import { EmptyState } from '@/components/common';

<EmptyState
  title="No tournaments found"
  description="Try adjusting your search or filters"
  iconType="search"
  suggestions={[
    'Try different keywords',
    'Clear some filters',
    'Check your spelling',
  ]}
  action={{
    label: 'Clear Filters',
    onClick: handleClearFilters,
  }}
/>
```

### `ClearFiltersButton`

Button component for clearing filters.

**Props:**
- `onClick: () => void` - Click handler
- `disabled?: boolean` - Disabled state
- `variant?: 'text' | 'outlined' | 'contained'` - Button variant
- `size?: 'small' | 'medium' | 'large'` - Button size
- `showIcon?: boolean` - Show clear icon
- `label?: string` - Button label (default: 'Clear Filters')

**Example:**
```typescript
import { ClearFiltersButton } from '@/components/common';

<ClearFiltersButton
  onClick={clearFilters}
  disabled={!hasActiveFilters}
/>
```

## Complete Example

Here's a complete example combining all utilities:

```typescript
import { useState } from 'react';
import { useSearch, useFilters } from '@/hooks';
import {
  createTextSearchFilter,
  createValueFilter,
  applyFilters,
} from '@/utils/filter-utils';
import {
  HighlightedText,
  EmptyState,
  ClearFiltersButton,
} from '@/components/common';

interface TournamentFilters {
  status: string;
  format: string;
}

function TournamentList() {
  const { searchQuery, debouncedSearchQuery, setSearchQuery } = useSearch();
  const {
    filters,
    setFilter,
    clearFilters,
    hasActiveFilters,
  } = useFilters<TournamentFilters>({
    initialFilters: { status: '', format: '' },
  });

  // Apply filters
  const filterPredicates = [
    createTextSearchFilter(debouncedSearchQuery, (t) => [t.name, t.description]),
    createValueFilter(filters.status, (t) => t.status),
    createValueFilter(filters.format, (t) => t.format),
  ];

  const filtered = applyFilters(tournaments, filterPredicates);

  return (
    <div>
      <TextField
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search tournaments..."
      />

      <Select
        value={filters.status}
        onChange={(e) => setFilter('status', e.target.value)}
      >
        <MenuItem value="">All</MenuItem>
        <MenuItem value="active">Active</MenuItem>
      </Select>

      {hasActiveFilters && (
        <ClearFiltersButton onClick={clearFilters} />
      )}

      {filtered.length === 0 ? (
        <EmptyState
          title="No tournaments found"
          iconType="search"
          suggestions={[
            'Try different keywords',
            'Clear some filters',
          ]}
          action={{ label: 'Clear Filters', onClick: clearFilters }}
        />
      ) : (
        filtered.map((tournament) => (
          <div key={tournament.id}>
            <HighlightedText
              text={tournament.name}
              query={debouncedSearchQuery}
            />
          </div>
        ))
      )}
    </div>
  );
}
```
