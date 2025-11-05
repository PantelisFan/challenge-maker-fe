/**
 * Tests for ClearFiltersButton component
 * Requirements: 19.4
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ClearFiltersButton } from './clear-filters-button';

describe('ClearFiltersButton', () => {
  it('renders with default label', () => {
    render(<ClearFiltersButton onClick={vi.fn()} />);

    expect(screen.getByText('Clear Filters')).toBeInTheDocument();
  });

  it('renders with custom label', () => {
    render(<ClearFiltersButton onClick={vi.fn()} label="Reset All" />);

    expect(screen.getByText('Reset All')).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<ClearFiltersButton onClick={handleClick} />);

    const button = screen.getByRole('button', { name: /clear filters/i });
    await user.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('is disabled when disabled prop is true', () => {
    render(<ClearFiltersButton onClick={vi.fn()} disabled />);

    const button = screen.getByRole('button', { name: /clear filters/i });
    expect(button).toBeDisabled();
  });

  it('is enabled by default', () => {
    render(<ClearFiltersButton onClick={vi.fn()} />);

    const button = screen.getByRole('button', { name: /clear filters/i });
    expect(button).not.toBeDisabled();
  });

  it('renders icon by default', () => {
    const { container } = render(<ClearFiltersButton onClick={vi.fn()} />);

    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('does not render icon when showIcon is false', () => {
    const { container } = render(
      <ClearFiltersButton onClick={vi.fn()} showIcon={false} />
    );

    expect(container.querySelector('svg')).not.toBeInTheDocument();
  });

  it('applies correct variant', () => {
    const { rerender } = render(
      <ClearFiltersButton onClick={vi.fn()} variant="outlined" />
    );

    let button = screen.getByRole('button', { name: /clear filters/i });
    expect(button).toHaveClass('MuiButton-outlined');

    rerender(<ClearFiltersButton onClick={vi.fn()} variant="contained" />);

    button = screen.getByRole('button', { name: /clear filters/i });
    expect(button).toHaveClass('MuiButton-contained');
  });

  it('applies correct size', () => {
    const { rerender } = render(
      <ClearFiltersButton onClick={vi.fn()} size="small" />
    );

    let button = screen.getByRole('button', { name: /clear filters/i });
    expect(button).toHaveClass('MuiButton-sizeSmall');

    rerender(<ClearFiltersButton onClick={vi.fn()} size="large" />);

    button = screen.getByRole('button', { name: /clear filters/i });
    expect(button).toHaveClass('MuiButton-sizeLarge');
  });
});
