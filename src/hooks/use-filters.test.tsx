/**
 * Tests for useFilters hook
 * Requirements: 19.3, 19.4
 */

import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useFilters } from './use-filters';

interface TestFilters {
  search: string;
  status: string;
  category: string;
  minPrice: number | null;
}

describe('useFilters', () => {
  it('initializes with default empty filters', () => {
    const { result } = renderHook(() => useFilters<TestFilters>());

    expect(result.current.filters).toEqual({});
    expect(result.current.hasActiveFilters).toBe(false);
    expect(result.current.activeFilterCount).toBe(0);
  });

  it('initializes with provided initial filters', () => {
    const initialFilters: Partial<TestFilters> = {
      search: '',
      status: 'active',
      category: '',
      minPrice: null,
    };

    const { result } = renderHook(() =>
      useFilters<TestFilters>({ initialFilters })
    );

    expect(result.current.filters).toEqual(initialFilters);
  });

  it('sets individual filter', () => {
    const { result } = renderHook(() =>
      useFilters<TestFilters>({
        initialFilters: { search: '', status: '', category: '', minPrice: null },
      })
    );

    act(() => {
      result.current.setFilter('status', 'active');
    });

    expect(result.current.filters.status).toBe('active');
  });

  it('sets multiple filters at once', () => {
    const { result } = renderHook(() =>
      useFilters<TestFilters>({
        initialFilters: { search: '', status: '', category: '', minPrice: null },
      })
    );

    act(() => {
      result.current.setFilters({
        status: 'active',
        category: 'electronics',
      });
    });

    expect(result.current.filters.status).toBe('active');
    expect(result.current.filters.category).toBe('electronics');
  });

  it('clears all filters', () => {
    const initialFilters: Partial<TestFilters> = {
      search: '',
      status: '',
      category: '',
      minPrice: null,
    };

    const { result } = renderHook(() =>
      useFilters<TestFilters>({ initialFilters })
    );

    act(() => {
      result.current.setFilters({
        status: 'active',
        category: 'electronics',
      });
    });

    act(() => {
      result.current.clearFilters();
    });

    expect(result.current.filters).toEqual(initialFilters);
  });

  it('clears individual filter', () => {
    const initialFilters: Partial<TestFilters> = {
      search: '',
      status: '',
      category: '',
      minPrice: null,
    };

    const { result } = renderHook(() =>
      useFilters<TestFilters>({ initialFilters })
    );

    act(() => {
      result.current.setFilter('status', 'active');
    });

    act(() => {
      result.current.clearFilter('status');
    });

    expect(result.current.filters.status).toBe('');
  });

  it('detects active filters correctly', () => {
    const { result } = renderHook(() =>
      useFilters<TestFilters>({
        initialFilters: { search: '', status: '', category: '', minPrice: null },
      })
    );

    expect(result.current.hasActiveFilters).toBe(false);

    act(() => {
      result.current.setFilter('status', 'active');
    });

    expect(result.current.hasActiveFilters).toBe(true);
  });

  it('counts active filters correctly', () => {
    const { result } = renderHook(() =>
      useFilters<TestFilters>({
        initialFilters: { search: '', status: '', category: '', minPrice: null },
      })
    );

    expect(result.current.activeFilterCount).toBe(0);

    act(() => {
      result.current.setFilters({
        status: 'active',
        category: 'electronics',
        minPrice: 100,
      });
    });

    expect(result.current.activeFilterCount).toBe(3);
  });

  it('does not count empty string as active filter', () => {
    const { result } = renderHook(() =>
      useFilters<TestFilters>({
        initialFilters: { search: '', status: '', category: '', minPrice: null },
      })
    );

    act(() => {
      result.current.setFilter('search', '');
    });

    expect(result.current.hasActiveFilters).toBe(false);
  });

  it('does not count null as active filter', () => {
    const { result } = renderHook(() =>
      useFilters<TestFilters>({
        initialFilters: { search: '', status: '', category: '', minPrice: null },
      })
    );

    act(() => {
      result.current.setFilter('minPrice', null);
    });

    expect(result.current.hasActiveFilters).toBe(false);
  });

  it('preserves other filters when setting one', () => {
    const { result } = renderHook(() =>
      useFilters<TestFilters>({
        initialFilters: { search: '', status: '', category: '', minPrice: null },
      })
    );

    act(() => {
      result.current.setFilter('status', 'active');
    });

    act(() => {
      result.current.setFilter('category', 'electronics');
    });

    expect(result.current.filters.status).toBe('active');
    expect(result.current.filters.category).toBe('electronics');
  });
});
