/**
 * Registration form component with multi-field form and password strength indicator
 */

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Box,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  CircularProgress,
  LinearProgress,
  Typography,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import {
  registerSchema,
  type RegisterFormData,
  calculatePasswordStrength,
  getPasswordStrengthLabel,
  getPasswordStrengthColor,
} from '@/utils/validation-schemas';

interface RegisterFormProps {
  onSubmit: (data: Omit<RegisterFormData, 'confirmPassword'>) => Promise<void>;
  isLoading?: boolean;
}

export function RegisterForm({ onSubmit, isLoading = false }: RegisterFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: yupResolver(registerSchema) as any,
    mode: 'onBlur',
  });

  const password = watch('password');

  // Update password strength when password changes
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value;
    setPasswordStrength(calculatePasswordStrength(newPassword));
  };

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleToggleConfirmPassword = () => {
    setShowConfirmPassword((prev) => !prev);
  };

  const handleFormSubmit = async (data: RegisterFormData) => {
    try {
      // Remove confirmPassword before sending to API
      const { confirmPassword, ...registerData } = data;
      await onSubmit(registerData);
    } catch (error) {
      // Error handling is done by the parent component
      console.error('Registration form error:', error);
    }
  };

  const isFormLoading = isLoading || isSubmitting;
  const strengthLabel = getPasswordStrengthLabel(passwordStrength);
  const strengthColor = getPasswordStrengthColor(passwordStrength);

  return (
    <Box component="form" onSubmit={handleSubmit(handleFormSubmit)} noValidate>
      <TextField
        {...register('username')}
        label="Username"
        fullWidth
        margin="normal"
        autoComplete="username"
        autoFocus
        error={!!errors.username}
        helperText={errors.username?.message}
        disabled={isFormLoading}
        inputProps={{
          'aria-label': 'Username',
        }}
      />

      <TextField
        {...register('email')}
        label="Email"
        type="email"
        fullWidth
        margin="normal"
        autoComplete="email"
        error={!!errors.email}
        helperText={errors.email?.message}
        disabled={isFormLoading}
        inputProps={{
          'aria-label': 'Email address',
        }}
      />

      <TextField
        {...register('password', {
          onChange: handlePasswordChange,
        })}
        label="Password"
        type={showPassword ? 'text' : 'password'}
        fullWidth
        margin="normal"
        autoComplete="new-password"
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

      {password && (
        <Box sx={{ mt: 1, mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
            <Typography variant="caption" color="text.secondary">
              Password strength:
            </Typography>
            <Typography
              variant="caption"
              color={`${strengthColor}.main`}
              fontWeight="medium"
            >
              {strengthLabel}
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={(passwordStrength / 4) * 100}
            color={strengthColor}
            sx={{ height: 6, borderRadius: 1 }}
          />
        </Box>
      )}

      <TextField
        {...register('confirmPassword')}
        label="Confirm Password"
        type={showConfirmPassword ? 'text' : 'password'}
        fullWidth
        margin="normal"
        autoComplete="new-password"
        error={!!errors.confirmPassword}
        helperText={errors.confirmPassword?.message}
        disabled={isFormLoading}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                aria-label={
                  showConfirmPassword ? 'Hide password' : 'Show password'
                }
                onClick={handleToggleConfirmPassword}
                edge="end"
                disabled={isFormLoading}
              >
                {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
        inputProps={{
          'aria-label': 'Confirm password',
        }}
      />

      <TextField
        {...register('firstName')}
        label="First Name (Optional)"
        fullWidth
        margin="normal"
        autoComplete="given-name"
        error={!!errors.firstName}
        helperText={errors.firstName?.message}
        disabled={isFormLoading}
        inputProps={{
          'aria-label': 'First name',
        }}
      />

      <TextField
        {...register('lastName')}
        label="Last Name (Optional)"
        fullWidth
        margin="normal"
        autoComplete="family-name"
        error={!!errors.lastName}
        helperText={errors.lastName?.message}
        disabled={isFormLoading}
        inputProps={{
          'aria-label': 'Last name',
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
            Creating account...
          </>
        ) : (
          'Create Account'
        )}
      </Button>
    </Box>
  );
}
