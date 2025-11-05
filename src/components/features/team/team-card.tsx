/**
 * TeamCard component - Display team summary
 * Requirements: 8.5, 20.2
 */

import { memo } from 'react';
import { Card, CardContent, CardActionArea, Avatar, Typography, Box, Chip } from '@mui/material';
import { People as PeopleIcon, AdminPanelSettings as AdminIcon } from '@mui/icons-material';
import type { Team } from '@/types';

interface TeamCardProps {
  team: Team;
  onClick?: (team: Team) => void;
}

/**
 * TeamCard component displaying team summary with member count and avatar
 * Requirements: 8.5, 20.2
 */
export const TeamCard = memo(function TeamCard({ team, onClick }: TeamCardProps) {
  const memberCount = team.memberIds.length;
  const adminCount = team.adminIds.length;

  const handleClick = () => {
    onClick?.(team);
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
        },
      }}
    >
      <CardActionArea onClick={handleClick} sx={{ flexGrow: 1 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Avatar
              alt={`${team.teamName} avatar`}
              sx={{
                width: 56,
                height: 56,
                mr: 2,
                bgcolor: 'primary.main',
              }}
            >
              {team.teamName.charAt(0).toUpperCase()}
            </Avatar>
            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
              <Typography
                variant="h6"
                component="h3"
                noWrap
                sx={{ fontWeight: 600 }}
              >
                {team.teamName}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, mt: 0.5, flexWrap: 'wrap' }}>
                <Chip
                  icon={<PeopleIcon />}
                  label={`${memberCount} ${memberCount === 1 ? 'member' : 'members'}`}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
                {adminCount > 0 && (
                  <Chip
                    icon={<AdminIcon />}
                    label={`${adminCount} ${adminCount === 1 ? 'admin' : 'admins'}`}
                    size="small"
                    color="secondary"
                    variant="outlined"
                  />
                )}
              </Box>
            </Box>
          </Box>

          {team.description && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                minHeight: '2.5em',
              }}
            >
              {team.description}
            </Typography>
          )}

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: 'block', mt: 1 }}
          >
            Created {new Date(team.createdAt).toLocaleDateString()}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
});
