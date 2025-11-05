import { Card as MuiCard } from '@mui/material';
import { styled } from '@mui/material/styles';
import type { CardProps as MuiCardProps } from '@mui/material/Card';

export interface CardProps extends MuiCardProps {
  elevation?: number;
  clickable?: boolean;
}

const StyledCard = styled(MuiCard, {
  shouldForwardProp: (prop) => prop !== 'clickable',
})<{ clickable?: boolean }>(({ theme, clickable }) => ({
  borderRadius: theme.shape.borderRadius,
  transition: 'all 200ms ease-in-out',
  ...(clickable && {
    cursor: 'pointer',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: theme.shadows[8],
    },
  }),
}));

export function Card({
  elevation = 2,
  onClick,
  clickable,
  children,
  ...props
}: CardProps) {
  const isClickable = clickable || !!onClick;

  return (
    <StyledCard
      elevation={elevation}
      onClick={onClick}
      clickable={isClickable}
      {...props}
    >
      {children}
    </StyledCard>
  );
}
