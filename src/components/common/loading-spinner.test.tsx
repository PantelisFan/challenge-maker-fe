import { render, screen } from '@testing-library/react';
import { LoadingSpinner } from './loading-spinner';

describe('LoadingSpinner', () => {
  it('renders loading spinner with default medium size', () => {
    render(<LoadingSpinner />);
    const spinner = screen.getByRole('status');
    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveAttribute('aria-label', 'Loading');
  });

  it('renders small size spinner', () => {
    const { container } = render(<LoadingSpinner size="small" />);
    const progress = container.querySelector('.MuiCircularProgress-root');
    expect(progress).toBeInTheDocument();
  });

  it('renders large size spinner', () => {
    const { container } = render(<LoadingSpinner size="large" />);
    const progress = container.querySelector('.MuiCircularProgress-root');
    expect(progress).toBeInTheDocument();
  });

  it('renders fullscreen spinner with backdrop', () => {
    const { container } = render(<LoadingSpinner fullScreen />);
    const backdrop = container.querySelector('.MuiBackdrop-root');
    expect(backdrop).toBeInTheDocument();
  });

  it('displays within 200ms for data fetching operations', () => {
    const startTime = Date.now();
    render(<LoadingSpinner />);
    const endTime = Date.now();
    const renderTime = endTime - startTime;
    
    // Should render almost instantly (well under 200ms)
    expect(renderTime).toBeLessThan(200);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });
});
