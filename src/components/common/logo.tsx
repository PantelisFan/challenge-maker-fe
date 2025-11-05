import { Box, Typography } from '@mui/material';
import { EmojiEvents as TrophyIcon } from '@mui/icons-material';

export interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  showText?: boolean;
  color?: string;
}

export function Logo({ size = 'medium', showText = true, color }: LogoProps) {
  const sizes = {
    small: { icon: 24, text: 'h6' as const },
    medium: { icon: 32, text: 'h5' as const },
    large: { icon: 48, text: 'h4' as const },
  };

  const { icon, text } = sizes[size];

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <TrophyIcon sx={{ fontSize: icon, color: color || 'inherit' }} />
      {showText && (
        <Typography
          variant={text}
          component="div"
          sx={{ fontWeight: 700, color: color || 'inherit' }}
        >
          Challenge Maker
        </Typography>
      )}
    </Box>
  );
}
