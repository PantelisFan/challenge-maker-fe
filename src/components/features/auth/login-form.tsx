/**
 * Login form component with email/password inputs and social login
 */

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Box,
  TextField,
  Button,
  Divider,
  Typography,
  InputAdornment,
  IconButton,
  CircularProgress,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Google as GoogleIcon,
  Facebook as FacebookIcon,
} from '@mui/icons-material';
import { loginSchema, type LoginFormData } from '@/utils/validation-schemas';

interface LoginFormProps {
  onSubmit: (data: LoginFormData) => Promise<void>;
  onGoogleLogin?: () => void;
  onFacebookLogin?: () => void;
  isLoading?: boolean;
}

export function LoginForm({
  onSubmit,
  onGoogleLogin,
  onFacebookLogin,
  isLoading = false,
}: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
    mode: 'onBlur',
  });

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleFormSubmit = async (data: LoginFormData) => {
    try {
      await onSubmit(data);
    } catch (error) {
      // Error handling is done by the parent component
      console.error('Login form error:', error);
    }
  };

  const isFormLoading = isLoading || isSubmitting;

  return (
    <Box component="form" onSubmit={handleSubmit(handleFormSubmit)} noValidate>
      <TextField
        {...register('username')}
        label="Username or Email"
        fullWidth
        margin="normal"
        autoComplete="username"
        autoFocus
        error={!!errors.username}
        helperText={errors.username?.message}
        disabled={isFormLoading}
        inputProps={{
          'aria-label': 'Username or email',
        }}
      />

      <TextField
        {...register('password')}
        label="Password"
        type={showPassword ? 'text' : 'password'}
        fullWidth
        margin="normal"
        autoComplete="current-password"
        error={!!errors.password}
        helperText={errors.password?.message}
        disabled={isFormLoading}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={handleTogglePassword}
                edge="end"
                disabled={isFormLoading}
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
        inputProps={{
          'aria-label': 'Password',
        }}
      />

      <Button
        type="submit"
        fullWidth
        variant="contained"
        size="large"
        disabled={isFormLoading}
        sx={{ mt: 3, mb: 2 }}
      >
        {isFormLoading ? (
          <>
            <CircularProgress size={20} sx={{ mr: 1 }} />
            Signing in...
          </>
        ) : (
          'Sign In'
        )}
      </Button>

      {(onGoogleLogin || onFacebookLogin) && (
        <>
          <Divider sx={{ my: 3 }}>
            <Typography variant="body2" color="text.secondary">
              OR
            </Typography>
          </Divider>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {onGoogleLogin && (
              <Button
                fullWidth
                variant="outlined"
                size="large"
                startIcon={<GoogleIcon />}
                onClick={onGoogleLogin}
                disabled={isFormLoading}
                sx={{
                  borderColor: 'divider',
                  color: 'text.primary',
                  '&:hover': {
                    borderColor: 'primary.main',
                    bgcolor: 'action.hover',
                  },
                }}
              >
                Continue with Google
              </Button>
            )}

            {onFacebookLogin && (
              <Button
                fullWidth
                variant="outlined"
                size="large"
                startIcon={<FacebookIcon />}
                onClick={onFacebookLogin}
                disabled={isFormLoading}
                sx={{
                  borderColor: 'divider',
                  color: 'text.primary',
                  '&:hover': {
                    borderColor: 'primary.main',
                    bgcolor: 'action.hover',
                  },
                }}
              >
                Continue with Facebook
              </Button>
            )}
          </Box>
        </>
      )}
    </Box>
  );
}
