import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Card } from './card';

describe('Card', () => {
  it('renders children content', () => {
    render(
      <Card>
        <div>Card content</div>
      </Card>
    );
    expect(screen.getByText('Card content')).toBeInTheDocument();
  });

  it('applies default elevation', () => {
    const { container } = render(<Card>Content</Card>);
    const card = container.firstChild as HTMLElement;
    expect(card).toHaveClass('MuiPaper-elevation2');
  });

  it('applies custom elevation', () => {
    const { container } = render(<Card elevation={4}>Content</Card>);
    const card = container.firstChild as HTMLElement;
    expect(card).toHaveClass('MuiPaper-elevation4');
  });

  it('handles click events when onClick is provided', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();
    const { container } = render(
      <Card onClick={handleClick}>Clickable card</Card>
    );
    
    const card = container.firstChild as HTMLElement;
    await user.click(card);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('applies clickable styles when onClick is provided', () => {
    const { container } = render(
      <Card onClick={() => {}}>Clickable</Card>
    );
    const card = container.firstChild as HTMLElement;
    expect(card).toHaveStyle({ cursor: 'pointer' });
  });

  it('applies clickable styles when clickable prop is true', () => {
    const { container } = render(<Card clickable>Clickable</Card>);
    const card = container.firstChild as HTMLElement;
    expect(card).toHaveStyle({ cursor: 'pointer' });
  });
});
