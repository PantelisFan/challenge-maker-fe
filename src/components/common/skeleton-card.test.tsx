import { render, screen } from '@testing-library/react';
import { SkeletonCard } from './skeleton-card';

describe('SkeletonCard', () => {
  it('renders tournament variant skeleton', () => {
    const { container } = render(<SkeletonCard variant="tournament" />);
    expect(container.querySelector('.MuiSkeleton-root')).toBeInTheDocument();
  });

  it('renders team variant skeleton', () => {
    const { container } = render(<SkeletonCard variant="team" />);
    expect(container.querySelector('.MuiSkeleton-root')).toBeInTheDocument();
  });

  it('renders match variant skeleton', () => {
    const { container } = render(<SkeletonCard variant="match" />);
    expect(container.querySelector('.MuiSkeleton-root')).toBeInTheDocument();
  });

  it('renders default tournament variant when no variant specified', () => {
    const { container } = render(<SkeletonCard />);
    expect(container.querySelector('.MuiSkeleton-root')).toBeInTheDocument();
  });
});
