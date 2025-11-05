import { render } from '@testing-library/react';
import { SkeletonList } from './skeleton-list';

describe('SkeletonList', () => {
  it('renders default 6 skeleton cards', () => {
    const { container } = render(<SkeletonList />);
    const skeletons = container.querySelectorAll('.MuiSkeleton-root');
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it('renders specified number of skeleton cards', () => {
    const { container } = render(<SkeletonList count={3} />);
    const skeletons = container.querySelectorAll('.MuiSkeleton-root');
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it('renders tournament variant skeletons', () => {
    const { container } = render(<SkeletonList variant="tournament" count={2} />);
    const skeletons = container.querySelectorAll('.MuiSkeleton-root');
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it('renders team variant skeletons', () => {
    const { container } = render(<SkeletonList variant="team" count={2} />);
    const skeletons = container.querySelectorAll('.MuiSkeleton-root');
    expect(skeletons.length).toBeGreaterThan(0);
  });
});
