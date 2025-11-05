import { render } from '@testing-library/react';
import { SkeletonDetail } from './skeleton-detail';

describe('SkeletonDetail', () => {
  it('renders tournament detail skeleton', () => {
    const { container } = render(<SkeletonDetail variant="tournament" />);
    const skeletons = container.querySelectorAll('.MuiSkeleton-root');
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it('renders team detail skeleton', () => {
    const { container } = render(<SkeletonDetail variant="team" />);
    const skeletons = container.querySelectorAll('.MuiSkeleton-root');
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it('renders default tournament variant', () => {
    const { container } = render(<SkeletonDetail />);
    const skeletons = container.querySelectorAll('.MuiSkeleton-root');
    expect(skeletons.length).toBeGreaterThan(0);
  });
});
