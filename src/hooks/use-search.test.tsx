/**
 * Tests for useSearch hook
 * Requirements: 19.1
 */

import { describe, it, expect, vi } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useSearch } from './use-search';

describe('useSearch', () => {
  it('initializes with empty search query', () => {
    const { result } = renderHook(() => useSearch());

    expect(result.current.searchQuery).toBe('');
    expect(result.current.debouncedSearchQuery).toBe('');
    expect(result.current.isSearching).toBe(false);
  });

  it('initializes with provided initial value', () => {
    const { result } = renderHook(() =>
      useSearch({ initialValue: 'test' })
    );

    expect(result.current.searchQuery).toBe('test');
  });

  it('updates search query immediately', () => {
    const { result } = renderHook(() => useSearch());

    act(() => {
      result.current.setSearchQuery('new query');
    });

    expect(result.current.searchQuery).toBe('new query');
  });

  it('debounces search query with default delay', async () => {
    const { result } = renderHook(() => useSearch());

    act(() => {
      result.current.setSearchQuery('test');
    });

    expect(result.current.searchQuery).toBe('test');
    expect(result.current.debouncedSearchQuery).toBe('');
    expect(result.current.isSearching).toBe(true);

    await waitFor(
      () => {
        expect(result.current.debouncedSearchQuery).toBe('test');
      },
      { timeout: 400 }
    );

    expect(result.current.isSearching).toBe(false);
  });

  it('debounces search query with custom delay', async () => {
    const { result } = renderHook(() => useSearch({ delay: 500 }));

    act(() => {
      result.current.setSearchQuery('test');
    });

    expect(result.current.isSearching).toBe(true);

    await waitFor(
      () => {
        expect(result.current.debouncedSearchQuery).toBe('test');
      },
      { timeout: 600 }
    );

    expect(result.current.isSearching).toBe(false);
  });

  it('clears search query', () => {
    const { result } = renderHook(() => useSearch({ initialValue: 'test' }));

    act(() => {
      result.current.clearSearch();
    });

    expect(result.current.searchQuery).toBe('');
  });

  it('cancels previous debounce when query changes', async () => {
    const { result } = renderHook(() => useSearch({ delay: 300 }));

    act(() => {
      result.current.setSearchQuery('first');
    });

    // Change query before debounce completes
    await new Promise((resolve) => setTimeout(resolve, 100));

    act(() => {
      result.current.setSearchQuery('second');
    });

    await waitFor(
      () => {
        expect(result.current.debouncedSearchQuery).toBe('second');
      },
      { timeout: 400 }
    );

    // Should never have been 'first'
    expect(result.current.debouncedSearchQuery).not.toBe('first');
  });
});
