/**
 * Tests for highlight-text utility
 * Requirements: 19.2
 */

import { describe, it, expect } from 'vitest';
import { getHighlightedParts, escapeRegExp } from './highlight-text';

describe('getHighlightedParts', () => {
  it('returns single non-match part when query is empty', () => {
    const result = getHighlightedParts('Hello World', '');
    expect(result).toEqual([{ text: 'Hello World', isMatch: false }]);
  });

  it('returns single non-match part when text is empty', () => {
    const result = getHighlightedParts('', 'test');
    expect(result).toEqual([{ text: '', isMatch: false }]);
  });

  it('highlights single match', () => {
    const result = getHighlightedParts('Hello World', 'World');
    expect(result).toEqual([
      { text: 'Hello ', isMatch: false },
      { text: 'World', isMatch: true },
    ]);
  });

  it('highlights multiple matches', () => {
    const result = getHighlightedParts('test test test', 'test');
    expect(result).toEqual([
      { text: 'test', isMatch: true },
      { text: ' ', isMatch: false },
      { text: 'test', isMatch: true },
      { text: ' ', isMatch: false },
      { text: 'test', isMatch: true },
    ]);
  });

  it('is case insensitive', () => {
    const result = getHighlightedParts('Hello World', 'world');
    expect(result).toEqual([
      { text: 'Hello ', isMatch: false },
      { text: 'World', isMatch: true },
    ]);
  });

  it('highlights partial matches', () => {
    const result = getHighlightedParts('Tournament', 'tour');
    expect(result).toEqual([
      { text: 'Tour', isMatch: true },
      { text: 'nament', isMatch: false },
    ]);
  });

  it('handles match at start of text', () => {
    const result = getHighlightedParts('Hello World', 'Hello');
    expect(result).toEqual([
      { text: 'Hello', isMatch: true },
      { text: ' World', isMatch: false },
    ]);
  });

  it('handles match at end of text', () => {
    const result = getHighlightedParts('Hello World', 'World');
    expect(result).toEqual([
      { text: 'Hello ', isMatch: false },
      { text: 'World', isMatch: true },
    ]);
  });

  it('handles entire text match', () => {
    const result = getHighlightedParts('Hello', 'Hello');
    expect(result).toEqual([{ text: 'Hello', isMatch: true }]);
  });
});

describe('escapeRegExp', () => {
  it('escapes special regex characters', () => {
    expect(escapeRegExp('.*+?^${}()|[]\\'))
      .toBe('\\.\\*\\+\\?\\^\\$\\{\\}\\(\\)\\|\\[\\]\\\\');
  });

  it('returns unchanged string without special characters', () => {
    expect(escapeRegExp('hello world')).toBe('hello world');
  });

  it('handles empty string', () => {
    expect(escapeRegExp('')).toBe('');
  });
});
