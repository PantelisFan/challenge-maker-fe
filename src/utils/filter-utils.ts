/**
 * Utility functions for filtering data with multiple criteria
 * Requirements: 19.3
 */

/**
 * Filter predicate function type
 */
export type FilterPredicate<T> = (item: T) => boolean;

/**
 * Combines multiple filter predicates with AND logic
 * @param predicates - Array of filter predicates
 * @returns Combined predicate that returns true only if all predicates pass
 */
export function combineFilters<T>(
  predicates: Array<FilterPredicate<T>>
): FilterPredicate<T> {
  return (item: T) => predicates.every((predicate) => predicate(item));
}

/**
 * Creates a text search filter predicate
 * @param searchQuery - The search query
 * @param getSearchableText - Function to extract searchable text from item
 * @returns Filter predicate
 */
export function createTextSearchFilter<T>(
  searchQuery: string,
  getSearchableText: (item: T) => string[]
): FilterPredicate<T> {
  if (!searchQuery.trim()) {
    return () => true;
  }

  const query = searchQuery.toLowerCase().trim();

  return (item: T) => {
    const searchableTexts = getSearchableText(item);
    return searchableTexts.some((text) =>
      text.toLowerCase().includes(query)
    );
  };
}

/**
 * Creates a value equality filter predicate
 * @param filterValue - The value to filter by
 * @param getValue - Function to extract value from item
 * @returns Filter predicate
 */
export function createValueFilter<T, V>(
  filterValue: V | null | undefined,
  getValue: (item: T) => V
): FilterPredicate<T> {
  if (filterValue === null || filterValue === undefined || filterValue === '') {
    return () => true;
  }

  return (item: T) => getValue(item) === filterValue;
}

/**
 * Creates a date range filter predicate
 * @param startDate - Start date (inclusive)
 * @param endDate - End date (inclusive)
 * @param getDate - Function to extract date from item
 * @returns Filter predicate
 */
export function createDateRangeFilter<T>(
  startDate: string | Date | null | undefined,
  endDate: string | Date | null | undefined,
  getDate: (item: T) => string | Date | null | undefined
): FilterPredicate<T> {
  const start = startDate ? new Date(startDate) : null;
  const end = endDate ? new Date(endDate) : null;

  if (!start && !end) {
    return () => true;
  }

  return (item: T) => {
    const itemDate = getDate(item);
    if (!itemDate) return false;

    const date = new Date(itemDate);

    if (start && date < start) return false;
    if (end && date > end) return false;

    return true;
  };
}

/**
 * Creates a custom filter predicate
 * @param filterValue - The filter value
 * @param predicate - Custom predicate function
 * @returns Filter predicate
 */
export function createCustomFilter<T, V>(
  filterValue: V | null | undefined,
  predicate: (item: T, value: V) => boolean
): FilterPredicate<T> {
  if (filterValue === null || filterValue === undefined || filterValue === '') {
    return () => true;
  }

  return (item: T) => predicate(item, filterValue as V);
}

/**
 * Applies multiple filters to an array with AND logic
 * @param items - Array of items to filter
 * @param filters - Array of filter predicates
 * @returns Filtered array
 */
export function applyFilters<T>(
  items: T[],
  filters: Array<FilterPredicate<T>>
): T[] {
  const combinedFilter = combineFilters(filters);
  return items.filter(combinedFilter);
}
