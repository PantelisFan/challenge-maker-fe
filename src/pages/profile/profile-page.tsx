import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Button,
  Divider,
  Chip,
  Stack,
} from '@mui/material';
import { Edit as EditIcon, Cancel as CancelIcon } from '@mui/icons-material';
import { useAuth } from '@/contexts/auth-context';
import { ProfileEditForm } from '@/components/features/user';
import { PasswordChangeForm } from '@/components/features/user';

export function ProfilePage() {
  const { user } = useAuth();
  const [isEditMode, setIsEditMode] = useState(false);
  const [showPasswordChange, setShowPasswordChange] = useState(false);

  if (!user) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h6">Please log in to view your profile</Typography>
      </Box>
    );
  }

  const handleEditToggle = () => {
    setIsEditMode(!isEditMode);
    setShowPasswordChange(false);
  };

  const handleEditSuccess = () => {
    setIsEditMode(false);
  };

  const handlePasswordChangeSuccess = () => {
    setShowPasswordChange(false);
  };

  return (
    <Box sx={{ p: 3, maxWidth: 1200, mx: 'auto' }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Profile
      </Typography>

      <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
        {/* Profile Information Card */}
        <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 66%' } }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6">Profile Information</Typography>
                {!isEditMode && (
                  <Button
                    variant="outlined"
                    startIcon={<EditIcon />}
                    onClick={handleEditToggle}
                  >
                    Edit Profile
                  </Button>
                )}
                {isEditMode && (
                  <Button
                    variant="outlined"
                    startIcon={<CancelIcon />}
                    onClick={handleEditToggle}
                  >
                    Cancel
                  </Button>
                )}
              </Box>

              {!isEditMode ? (
                <>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <Avatar
                      src={user.avatar}
                      alt={user.username}
                      sx={{ width: 100, height: 100, mr: 3 }}
                    >
                      {user.username.charAt(0).toUpperCase()}
                    </Avatar>
                    <Box>
                      <Typography variant="h5" gutterBottom>
                        {user.firstName && user.lastName
                          ? `${user.firstName} ${user.lastName}`
                          : user.username}
                      </Typography>
                      <Chip
                        label={user.role}
                        color={user.role === 'admin' ? 'primary' : 'default'}
                        size="small"
                      />
                    </Box>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        Username
                      </Typography>
                      <Typography variant="body1" gutterBottom>
                        {user.username}
                      </Typography>
                    </Box>

                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        Email
                      </Typography>
                      <Typography variant="body1" gutterBottom>
                        {user.email}
                      </Typography>
                    </Box>

                    {user.firstName && (
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary">
                          First Name
                        </Typography>
                        <Typography variant="body1" gutterBottom>
                          {user.firstName}
                        </Typography>
                      </Box>
                    )}

                    {user.lastName && (
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary">
                          Last Name
                        </Typography>
                        <Typography variant="body1" gutterBottom>
                          {user.lastName}
                        </Typography>
                      </Box>
                    )}

                    {user.bio && (
                      <Box sx={{ gridColumn: '1 / -1' }}>
                        <Typography variant="subtitle2" color="text.secondary">
                          Bio
                        </Typography>
                        <Typography variant="body1" gutterBottom>
                          {user.bio}
                        </Typography>
                      </Box>
                    )}

                    {user.authProvider && (
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary">
                          Auth Provider
                        </Typography>
                        <Typography variant="body1" gutterBottom sx={{ textTransform: 'capitalize' }}>
                          {user.authProvider}
                        </Typography>
                      </Box>
                    )}

                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        Member Since
                      </Typography>
                      <Typography variant="body1" gutterBottom>
                        {new Date(user.createdAt).toLocaleDateString()}
                      </Typography>
                    </Box>
                  </Box>
                </>
              ) : (
                <ProfileEditForm user={user} onSuccess={handleEditSuccess} onCancel={handleEditToggle} />
              )}
            </CardContent>
          </Card>
        </Box>

        {/* Security Card */}
        <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 33%' } }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Security
              </Typography>
              <Divider sx={{ my: 2 }} />

              {!showPasswordChange ? (
                <>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    Keep your account secure by using a strong password.
                  </Typography>
                  <Button
                    variant="outlined"
                    fullWidth
                    onClick={() => setShowPasswordChange(true)}
                    disabled={isEditMode}
                  >
                    Change Password
                  </Button>
                </>
              ) : (
                <PasswordChangeForm
                  userId={user.id}
                  onSuccess={handlePasswordChangeSuccess}
                  onCancel={() => setShowPasswordChange(false)}
                />
              )}
            </CardContent>
          </Card>
        </Box>
      </Stack>
    </Box>
  );
}
