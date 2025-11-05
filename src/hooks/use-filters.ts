/**
 * Custom hook for managing multiple filters
 * Requirements: 19.3, 19.4
 */

import { useState, useMemo, useCallback } from 'react';

export interface FilterState {
  [key: string]: any;
}

interface UseFiltersOptions<T extends FilterState> {
  initialFilters?: Partial<T>;
}

interface UseFiltersReturn<T extends FilterState> {
  filters: T;
  setFilter: <K extends keyof T>(key: K, value: T[K]) => void;
  setFilters: (filters: Partial<T>) => void;
  clearFilters: () => void;
  clearFilter: <K extends keyof T>(key: K) => void;
  hasActiveFilters: boolean;
  activeFilterCount: number;
}

/**
 * Hook for managing filter state with multiple criteria
 * @param options - Configuration options
 * @returns Filter state and handlers
 */
export function useFilters<T extends FilterState>(
  options: UseFiltersOptions<T> = {}
): UseFiltersReturn<T> {
  const { initialFilters = {} as T } = options;

  const [filters, setFiltersState] = useState<T>(initialFilters as T);

  const setFilter = useCallback(<K extends keyof T>(key: K, value: T[K]) => {
    setFiltersState((prev) => ({
      ...prev,
      [key]: value,
    }));
  }, []);

  const setFilters = useCallback((newFilters: Partial<T>) => {
    setFiltersState((prev) => ({
      ...prev,
      ...newFilters,
    }));
  }, []);

  const clearFilters = useCallback(() => {
    setFiltersState(initialFilters as T);
  }, [initialFilters]);

  const clearFilter = useCallback(
    <K extends keyof T>(key: K) => {
      setFiltersState((prev) => ({
        ...prev,
        [key]: initialFilters[key],
      }));
    },
    [initialFilters]
  );

  const hasActiveFilters = useMemo(() => {
    return Object.entries(filters).some(([key, value]) => {
      const initialValue = initialFilters[key as keyof T];
      return value !== initialValue && value !== '' && value !== null && value !== undefined;
    });
  }, [filters, initialFilters]);

  const activeFilterCount = useMemo(() => {
    return Object.entries(filters).filter(([key, value]) => {
      const initialValue = initialFilters[key as keyof T];
      return value !== initialValue && value !== '' && value !== null && value !== undefined;
    }).length;
  }, [filters, initialFilters]);

  return {
    filters,
    setFilter,
    setFilters,
    clearFilters,
    clearFilter,
    hasActiveFilters,
    activeFilterCount,
  };
}
