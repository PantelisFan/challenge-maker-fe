/**
 * Tests for EmptyState component
 * Requirements: 19.5
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EmptyState } from './empty-state';

describe('EmptyState', () => {
  it('renders title', () => {
    render(<EmptyState title="No results found" />);

    expect(screen.getByText('No results found')).toBeInTheDocument();
  });

  it('renders description when provided', () => {
    render(
      <EmptyState
        title="No results"
        description="Try adjusting your filters"
      />
    );

    expect(screen.getByText('Try adjusting your filters')).toBeInTheDocument();
  });

  it('renders default icon based on iconType', () => {
    const { container } = render(
      <EmptyState title="No results" iconType="search" />
    );

    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('renders custom icon when provided', () => {
    render(
      <EmptyState
        title="No results"
        icon={<div data-testid="custom-icon">Custom</div>}
      />
    );

    expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
  });

  it('renders suggestions list', () => {
    const suggestions = [
      'Try different keywords',
      'Clear some filters',
      'Check your spelling',
    ];

    render(<EmptyState title="No results" suggestions={suggestions} />);

    suggestions.forEach((suggestion) => {
      expect(screen.getByText(suggestion)).toBeInTheDocument();
    });
  });

  it('renders primary action button', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <EmptyState
        title="No results"
        action={{ label: 'Clear Filters', onClick: handleClick }}
      />
    );

    const button = screen.getByRole('button', { name: 'Clear Filters' });
    expect(button).toBeInTheDocument();

    await user.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('renders secondary action button', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <EmptyState
        title="No results"
        secondaryAction={{ label: 'Go Back', onClick: handleClick }}
      />
    );

    const button = screen.getByRole('button', { name: 'Go Back' });
    expect(button).toBeInTheDocument();

    await user.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('renders both action buttons', () => {
    render(
      <EmptyState
        title="No results"
        action={{ label: 'Primary', onClick: vi.fn() }}
        secondaryAction={{ label: 'Secondary', onClick: vi.fn() }}
      />
    );

    expect(screen.getByRole('button', { name: 'Primary' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Secondary' })).toBeInTheDocument();
  });

  it('does not render suggestions section when empty', () => {
    render(<EmptyState title="No results" suggestions={[]} />);

    expect(screen.queryByText('Try the following:')).not.toBeInTheDocument();
  });

  it('does not render actions when not provided', () => {
    render(<EmptyState title="No results" />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
