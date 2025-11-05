/**
 * Custom hook for search functionality with debouncing
 * Requirements: 19.1
 */

import { useState, useMemo } from 'react';
import { useDebouncedValue } from './use-debounced-value';

interface UseSearchOptions {
  delay?: number;
  initialValue?: string;
}

interface UseSearchReturn {
  searchQuery: string;
  debouncedSearchQuery: string;
  setSearchQuery: (query: string) => void;
  clearSearch: () => void;
  isSearching: boolean;
}

/**
 * Hook for managing search state with debouncing
 * @param options - Configuration options
 * @returns Search state and handlers
 */
export function useSearch(options: UseSearchOptions = {}): UseSearchReturn {
  const { delay = 300, initialValue = '' } = options;
  
  const [searchQuery, setSearchQuery] = useState<string>(initialValue);
  const debouncedSearchQuery = useDebouncedValue(searchQuery, delay);
  
  const isSearching = useMemo(
    () => searchQuery !== debouncedSearchQuery,
    [searchQuery, debouncedSearchQuery]
  );
  
  const clearSearch = () => {
    setSearchQuery('');
  };
  
  return {
    searchQuery,
    debouncedSearchQuery,
    setSearchQuery,
    clearSearch,
    isSearching,
  };
}
