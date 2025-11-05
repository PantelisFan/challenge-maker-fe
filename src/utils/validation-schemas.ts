/**
 * Form validation schemas using Yup
 */

import * as yup from 'yup';

/**
 * Login form validation schema
 */
export const loginSchema = yup.object({
  username: yup
    .string()
    .required('Username or email is required')
    .trim(),
  password: yup
    .string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters'),
});

export type LoginFormData = yup.InferType<typeof loginSchema>;

/**
 * Registration form validation schema
 */
export const registerSchema = yup.object({
  username: yup
    .string()
    .required('Username is required')
    .min(3, 'Username must be at least 3 characters')
    .max(50, 'Username must not exceed 50 characters')
    .matches(
      /^[a-zA-Z0-9_-]+$/,
      'Username can only contain letters, numbers, hyphens, and underscores'
    )
    .trim(),
  email: yup
    .string()
    .required('Email is required')
    .email('Please enter a valid email address')
    .trim(),
  password: yup
    .string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password must not exceed 128 characters')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])/,
      'Password must contain uppercase, lowercase, number, and special character'
    ),
  confirmPassword: yup
    .string()
    .required('Please confirm your password')
    .oneOf([yup.ref('password')], 'Passwords must match'),
  firstName: yup
    .string()
    .trim()
    .optional(),
  lastName: yup
    .string()
    .trim()
    .optional(),
});

export type RegisterFormData = yup.InferType<typeof registerSchema>;

/**
 * Calculate password strength (0-4)
 * 0: Very weak
 * 1: Weak
 * 2: Fair
 * 3: Good
 * 4: Strong
 */
export function calculatePasswordStrength(password: string): number {
  if (!password) return 0;

  let strength = 0;

  // Length check
  if (password.length >= 8) strength++;
  if (password.length >= 12) strength++;

  // Character variety checks
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[^a-zA-Z0-9]/.test(password)) strength++;

  // Cap at 4
  return Math.min(strength, 4);
}

/**
 * Get password strength label
 */
export function getPasswordStrengthLabel(strength: number): string {
  const labels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
  return labels[strength] || 'Very Weak';
}

/**
 * Get password strength color
 */
export function getPasswordStrengthColor(
  strength: number
): 'error' | 'warning' | 'info' | 'success' {
  if (strength <= 1) return 'error';
  if (strength === 2) return 'warning';
  if (strength === 3) return 'info';
  return 'success';
}

/**
 * Profile update validation schema
 */
export const profileUpdateSchema = yup.object({
  username: yup
    .string()
    .required('Username is required')
    .min(3, 'Username must be at least 3 characters')
    .max(50, 'Username must not exceed 50 characters')
    .matches(
      /^[a-zA-Z0-9_-]+$/,
      'Username can only contain letters, numbers, hyphens, and underscores'
    )
    .trim(),
  email: yup
    .string()
    .required('Email is required')
    .email('Please enter a valid email address')
    .trim(),
  firstName: yup
    .string()
    .max(50, 'First name must not exceed 50 characters')
    .trim()
    .default(''),
  lastName: yup
    .string()
    .max(50, 'Last name must not exceed 50 characters')
    .trim()
    .default(''),
  bio: yup
    .string()
    .max(500, 'Bio must not exceed 500 characters')
    .trim()
    .default(''),
});

export type ProfileUpdateFormData = yup.InferType<typeof profileUpdateSchema>;

/**
 * Password change validation schema
 */
export const passwordChangeSchema = yup.object({
  currentPassword: yup
    .string()
    .required('Current password is required'),
  newPassword: yup
    .string()
    .required('New password is required')
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password must not exceed 128 characters')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])/,
      'Password must contain uppercase, lowercase, number, and special character'
    )
    .notOneOf([yup.ref('currentPassword')], 'New password must be different from current password'),
  confirmPassword: yup
    .string()
    .required('Please confirm your new password')
    .oneOf([yup.ref('newPassword')], 'Passwords must match'),
});

export type PasswordChangeFormData = yup.InferType<typeof passwordChangeSchema>;

/**
 * Tournament creation validation schema
 */
export const tournamentSchema = yup.object({
  name: yup
    .string()
    .required('Tournament name is required')
    .min(3, 'Name must be at least 3 characters')
    .max(100, 'Name must not exceed 100 characters')
    .trim(),
  description: yup
    .string()
    .max(1000, 'Description must not exceed 1000 characters')
    .trim()
    .optional(),
  format: yup
    .string()
    .oneOf(
      ['single-elimination', 'double-elimination', 'round-robin', 'swiss'],
      'Please select a valid tournament format'
    )
    .required('Tournament format is required'),
  maxParticipants: yup
    .number()
    .required('Maximum participants is required')
    .min(2, 'Must have at least 2 participants')
    .max(256, 'Cannot exceed 256 participants')
    .integer('Must be a whole number'),
  isTeamGame: yup
    .boolean()
    .required('Please specify if this is a team-based tournament'),
  hasThirdPlaceMatch: yup
    .boolean()
    .required('Please specify if there should be a third-place match'),
  seedingType: yup
    .string()
    .oneOf(['random', 'manual', 'ranked'], 'Please select a valid seeding method')
    .required('Seeding method is required'),
  registrationStartDate: yup
    .date()
    .required('Registration start date is required')
    .min(new Date(), 'Registration start date must be in the future'),
  registrationEndDate: yup
    .date()
    .required('Registration end date is required')
    .min(
      yup.ref('registrationStartDate'),
      'Registration end date must be after start date'
    ),
  startTime: yup
    .date()
    .required('Tournament start date is required')
    .min(
      yup.ref('registrationEndDate'),
      'Tournament start date must be after registration end date'
    ),
});

export type TournamentFormData = yup.InferType<typeof tournamentSchema>;
