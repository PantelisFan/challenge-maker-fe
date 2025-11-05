import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Box,
  TextField,
  Button,
  Avatar,
  IconButton,
  Typography,
  CircularProgress,
  Stack,
} from '@mui/material';
import { PhotoCamera as PhotoCameraIcon } from '@mui/icons-material';
import { profileUpdateSchema } from '@/utils/validation-schemas';
import type { User } from '@/types/user.types';
import { userApi } from '@/services/api/user.api';
import { useAuth } from '@/contexts/auth-context';
import { useToast } from '@/contexts/notification-context';

interface ProfileEditFormProps {
  user: User;
  onSuccess: () => void;
  onCancel: () => void;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

export function ProfileEditForm({ user, onSuccess, onCancel }: ProfileEditFormProps) {
  const { refreshUser } = useAuth();
  const { showSuccess, showError } = useToast();
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | undefined>(user.avatar);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);

  const form = useForm({
    resolver: yupResolver(profileUpdateSchema),
    defaultValues: {
      username: user.username,
      email: user.email,
      firstName: user.firstName || '',
      lastName: user.lastName || '',
      bio: user.bio || '',
    },
  });

  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = form;
  const bioValue = watch('bio');

  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      showError('Please upload a valid image file (JPEG, PNG, GIF, or WebP)');
      return;
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      showError('File size must be less than 5MB');
      return;
    }

    setAvatarFile(file);

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatarPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const onSubmit = async (data: any) => {
    try {
      // Upload avatar first if changed
      if (avatarFile) {
        setIsUploadingAvatar(true);
        try {
          await userApi.uploadAvatar(user.id, avatarFile);
          showSuccess('Avatar updated successfully');
        } catch (error) {
          showError('Failed to upload avatar');
          throw error;
        } finally {
          setIsUploadingAvatar(false);
        }
      }

      // Update profile data
      const updateData = {
        username: data.username,
        email: data.email,
        name: data.firstName && data.lastName ? `${data.firstName} ${data.lastName}` : undefined,
        bio: data.bio || undefined,
      };

      await userApi.update(user.id, updateData);
      await refreshUser();
      showSuccess('Profile updated successfully');
      onSuccess();
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || 'Failed to update profile';
      showError(errorMessage);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* Avatar Upload */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <Avatar
          src={avatarPreview}
          alt={user.username}
          sx={{ width: 100, height: 100, mr: 2 }}
        >
          {user.username.charAt(0).toUpperCase()}
        </Avatar>
        <Box>
          <input
            accept="image/*"
            style={{ display: 'none' }}
            id="avatar-upload"
            type="file"
            onChange={handleAvatarChange}
            disabled={isSubmitting || isUploadingAvatar}
          />
          <label htmlFor="avatar-upload">
            <IconButton
              color="primary"
              aria-label="upload avatar"
              component="span"
              disabled={isSubmitting || isUploadingAvatar}
            >
              <PhotoCameraIcon />
            </IconButton>
          </label>
          <Typography variant="caption" display="block" color="text.secondary">
            Upload new avatar (max 5MB)
          </Typography>
          <Typography variant="caption" display="block" color="text.secondary">
            Supported: JPEG, PNG, GIF, WebP
          </Typography>
        </Box>
      </Box>

      <Stack spacing={2}>
        <TextField
          {...register('username')}
          label="Username"
          fullWidth
          error={!!errors.username}
          helperText={errors.username?.message}
          disabled={isSubmitting}
        />

        <TextField
          {...register('email')}
          label="Email"
          type="email"
          fullWidth
          error={!!errors.email}
          helperText={errors.email?.message}
          disabled={isSubmitting}
        />

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <TextField
            {...register('firstName')}
            label="First Name"
            fullWidth
            error={!!errors.firstName}
            helperText={errors.firstName?.message}
            disabled={isSubmitting}
          />

          <TextField
            {...register('lastName')}
            label="Last Name"
            fullWidth
            error={!!errors.lastName}
            helperText={errors.lastName?.message}
            disabled={isSubmitting}
          />
        </Box>

        <TextField
          {...register('bio')}
          label="Bio"
          fullWidth
          multiline
          rows={4}
          error={!!errors.bio}
          helperText={errors.bio?.message || `${500 - (bioValue?.length || 0)} characters remaining`}
          disabled={isSubmitting}
        />
      </Stack>

      <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
        <Button
          type="submit"
          variant="contained"
          disabled={isSubmitting || isUploadingAvatar}
          startIcon={isSubmitting || isUploadingAvatar ? <CircularProgress size={20} /> : null}
        >
          {isSubmitting || isUploadingAvatar ? 'Saving...' : 'Save Changes'}
        </Button>
        <Button
          variant="outlined"
          onClick={onCancel}
          disabled={isSubmitting || isUploadingAvatar}
        >
          Cancel
        </Button>
      </Box>
    </Box>
  );
}
