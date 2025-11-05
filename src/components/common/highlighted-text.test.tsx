/**
 * Tests for HighlightedText component
 * Requirements: 19.2
 */

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { HighlightedText } from './highlighted-text';

describe('HighlightedText', () => {
  it('renders text without highlighting when query is empty', () => {
    const { container } = render(
      <HighlightedText text="Hello World" query="" />
    );

    expect(container.textContent).toBe('Hello World');
    expect(container.querySelector('.MuiBox-root')).toBeNull();
  });

  it('highlights matching text', () => {
    const { container } = render(
      <HighlightedText text="Hello World" query="World" />
    );

    expect(container.textContent).toBe('Hello World');
    // Check for MUI Box component with styling
    const highlighted = container.querySelector('.MuiBox-root');
    expect(highlighted).toBeTruthy();
    expect(highlighted?.textContent).toBe('World');
  });

  it('highlights multiple matches', () => {
    const { container } = render(
      <HighlightedText text="test test test" query="test" />
    );

    const highlighted = container.querySelectorAll('.MuiBox-root');
    expect(highlighted).toHaveLength(3);
  });

  it('is case insensitive', () => {
    const { container } = render(
      <HighlightedText text="Hello World" query="world" />
    );

    const highlighted = container.querySelector('.MuiBox-root');
    expect(highlighted?.textContent).toBe('World');
  });

  it('renders empty text', () => {
    const { container } = render(
      <HighlightedText text="" query="test" />
    );

    expect(container.textContent).toBe('');
  });

  it('applies custom highlight colors', () => {
    const { container } = render(
      <HighlightedText
        text="Hello World"
        query="World"
        highlightColor="red"
        highlightBgColor="yellow"
      />
    );

    const highlighted = container.querySelector('.MuiBox-root');
    expect(highlighted).toBeTruthy();
  });
});
