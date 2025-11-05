import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { ProfileEditForm } from './profile-edit-form';
import type { User } from '@/types/user.types';

// Mock the contexts
vi.mock('@/contexts/auth-context', () => ({
  useAuth: () => ({
    refreshUser: vi.fn(),
  }),
}));

vi.mock('@/contexts/notification-context', () => ({
  useToast: () => ({
    showSuccess: vi.fn(),
    showError: vi.fn(),
  }),
}));

// Mock the user API
vi.mock('@/services/api/user.api', () => ({
  userApi: {
    update: vi.fn().mockResolvedValue({}),
    uploadAvatar: vi.fn().mockResolvedValue({}),
  },
}));

describe('ProfileEditForm', () => {
  const mockUser: User = {
    id: '1',
    username: 'testuser',
    email: 'test@example.com',
    firstName: 'Test',
    lastName: 'User',
    role: 'user',
    createdAt: '2024-01-01T00:00:00Z',
  };

  const mockOnSuccess = vi.fn();
  const mockOnCancel = vi.fn();

  it('renders form with user data', () => {
    render(
      <ProfileEditForm
        user={mockUser}
        onSuccess={mockOnSuccess}
        onCancel={mockOnCancel}
      />
    );

    expect(screen.getByLabelText(/username/i)).toHaveValue('testuser');
    expect(screen.getByLabelText(/email/i)).toHaveValue('test@example.com');
    expect(screen.getByLabelText(/first name/i)).toHaveValue('Test');
    expect(screen.getByLabelText(/last name/i)).toHaveValue('User');
  });

  it('displays avatar upload button', () => {
    render(
      <ProfileEditForm
        user={mockUser}
        onSuccess={mockOnSuccess}
        onCancel={mockOnCancel}
      />
    );

    expect(screen.getByLabelText(/upload avatar/i)).toBeInTheDocument();
  });

  it('shows validation error for invalid username', async () => {
    const user = userEvent.setup();
    render(
      <ProfileEditForm
        user={mockUser}
        onSuccess={mockOnSuccess}
        onCancel={mockOnCancel}
      />
    );

    const usernameInput = screen.getByLabelText(/username/i);
    await user.clear(usernameInput);
    await user.type(usernameInput, 'ab');
    await user.tab();

    await waitFor(() => {
      expect(screen.getByText(/username must be at least 3 characters/i)).toBeInTheDocument();
    });
  });

  it('calls onCancel when cancel button is clicked', async () => {
    const user = userEvent.setup();
    render(
      <ProfileEditForm
        user={mockUser}
        onSuccess={mockOnSuccess}
        onCancel={mockOnCancel}
      />
    );

    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    await user.click(cancelButton);

    expect(mockOnCancel).toHaveBeenCalled();
  });
});
