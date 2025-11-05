/**
 * Tests for filter-utils
 * Requirements: 19.3
 */

import { describe, it, expect } from 'vitest';
import {
  combineFilters,
  createTextSearchFilter,
  createValueFilter,
  createDateRangeFilter,
  createCustomFilter,
  applyFilters,
} from './filter-utils';

interface TestItem {
  id: number;
  name: string;
  description: string;
  status: string;
  date: string;
}

const testItems: TestItem[] = [
  { id: 1, name: 'Item One', description: 'First item', status: 'active', date: '2024-01-15' },
  { id: 2, name: 'Item Two', description: 'Second item', status: 'inactive', date: '2024-02-20' },
  { id: 3, name: 'Item Three', description: 'Third item', status: 'active', date: '2024-03-10' },
];

describe('combineFilters', () => {
  it('returns true when all predicates pass', () => {
    const filter1 = (item: TestItem) => item.id > 0;
    const filter2 = (item: TestItem) => item.status === 'active';
    const combined = combineFilters([filter1, filter2]);

    expect(combined(testItems[0])).toBe(true);
    expect(combined(testItems[1])).toBe(false);
  });

  it('returns true when no predicates provided', () => {
    const combined = combineFilters<TestItem>([]);
    expect(combined(testItems[0])).toBe(true);
  });

  it('returns false when any predicate fails', () => {
    const filter1 = (item: TestItem) => item.id > 0;
    const filter2 = (item: TestItem) => item.status === 'inactive';
    const filter3 = (item: TestItem) => item.name.includes('One');
    const combined = combineFilters([filter1, filter2, filter3]);

    expect(combined(testItems[0])).toBe(false);
  });
});

describe('createTextSearchFilter', () => {
  it('returns all items when query is empty', () => {
    const filter = createTextSearchFilter<TestItem>(
      '',
      (item) => [item.name, item.description]
    );

    expect(testItems.filter(filter)).toHaveLength(3);
  });

  it('filters by text in name', () => {
    const filter = createTextSearchFilter<TestItem>(
      'One',
      (item) => [item.name, item.description]
    );

    const result = testItems.filter(filter);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(1);
  });

  it('filters by text in description', () => {
    const filter = createTextSearchFilter<TestItem>(
      'Second',
      (item) => [item.name, item.description]
    );

    const result = testItems.filter(filter);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(2);
  });

  it('is case insensitive', () => {
    const filter = createTextSearchFilter<TestItem>(
      'ITEM',
      (item) => [item.name, item.description]
    );

    expect(testItems.filter(filter)).toHaveLength(3);
  });

  it('trims whitespace from query', () => {
    const filter = createTextSearchFilter<TestItem>(
      '  One  ',
      (item) => [item.name]
    );

    const result = testItems.filter(filter);
    expect(result).toHaveLength(1);
  });
});

describe('createValueFilter', () => {
  it('returns all items when filter value is null', () => {
    const filter = createValueFilter<TestItem, string>(
      null,
      (item) => item.status
    );

    expect(testItems.filter(filter)).toHaveLength(3);
  });

  it('returns all items when filter value is empty string', () => {
    const filter = createValueFilter<TestItem, string>(
      '',
      (item) => item.status
    );

    expect(testItems.filter(filter)).toHaveLength(3);
  });

  it('filters by exact value match', () => {
    const filter = createValueFilter<TestItem, string>(
      'active',
      (item) => item.status
    );

    const result = testItems.filter(filter);
    expect(result).toHaveLength(2);
    expect(result.every((item) => item.status === 'active')).toBe(true);
  });
});

describe('createDateRangeFilter', () => {
  it('returns all items when no dates provided', () => {
    const filter = createDateRangeFilter<TestItem>(
      null,
      null,
      (item) => item.date
    );

    expect(testItems.filter(filter)).toHaveLength(3);
  });

  it('filters by start date', () => {
    const filter = createDateRangeFilter<TestItem>(
      '2024-02-01',
      null,
      (item) => item.date
    );

    const result = testItems.filter(filter);
    expect(result).toHaveLength(2);
    expect(result.map((item) => item.id)).toEqual([2, 3]);
  });

  it('filters by end date', () => {
    const filter = createDateRangeFilter<TestItem>(
      null,
      '2024-02-01',
      (item) => item.date
    );

    const result = testItems.filter(filter);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(1);
  });

  it('filters by date range', () => {
    const filter = createDateRangeFilter<TestItem>(
      '2024-01-01',
      '2024-02-28',
      (item) => item.date
    );

    const result = testItems.filter(filter);
    expect(result).toHaveLength(2);
    expect(result.map((item) => item.id)).toEqual([1, 2]);
  });

  it('excludes items with null dates', () => {
    const itemsWithNull = [
      ...testItems,
      { id: 4, name: 'Item Four', description: 'Fourth', status: 'active', date: null as any },
    ];

    const filter = createDateRangeFilter<TestItem>(
      '2024-01-01',
      null,
      (item) => item.date
    );

    const result = itemsWithNull.filter(filter);
    expect(result).toHaveLength(3);
  });
});

describe('createCustomFilter', () => {
  it('returns all items when filter value is null', () => {
    const filter = createCustomFilter<TestItem, number>(
      null,
      (item, value) => item.id > value
    );

    expect(testItems.filter(filter)).toHaveLength(3);
  });

  it('applies custom predicate', () => {
    const filter = createCustomFilter<TestItem, number>(
      1,
      (item, value) => item.id > value
    );

    const result = testItems.filter(filter);
    expect(result).toHaveLength(2);
    expect(result.map((item) => item.id)).toEqual([2, 3]);
  });
});

describe('applyFilters', () => {
  it('applies multiple filters with AND logic', () => {
    const filters = [
      createValueFilter<TestItem, string>('active', (item) => item.status),
      createTextSearchFilter<TestItem>('Three', (item) => [item.name]),
    ];

    const result = applyFilters(testItems, filters);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(3);
  });

  it('returns all items when no filters provided', () => {
    const result = applyFilters(testItems, []);
    expect(result).toHaveLength(3);
  });

  it('returns empty array when filters exclude all items', () => {
    const filters = [
      createValueFilter<TestItem, string>('nonexistent', (item) => item.status),
    ];

    const result = applyFilters(testItems, filters);
    expect(result).toHaveLength(0);
  });
});
