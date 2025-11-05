import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { PasswordChangeForm } from './password-change-form';

// Mock the notification context
vi.mock('@/contexts/notification-context', () => ({
  useToast: () => ({
    showSuccess: vi.fn(),
    showError: vi.fn(),
  }),
}));

// Mock the user API
vi.mock('@/services/api/user.api', () => ({
  userApi: {
    changePassword: vi.fn().mockResolvedValue({}),
  },
}));

describe('PasswordChangeForm', () => {
  const mockOnSuccess = vi.fn();
  const mockOnCancel = vi.fn();
  const userId = '1';

  it('renders password change form', () => {
    render(
      <PasswordChangeForm
        userId={userId}
        onSuccess={mockOnSuccess}
        onCancel={mockOnCancel}
      />
    );

    expect(screen.getByLabelText(/current password/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^new password$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/confirm new password/i)).toBeInTheDocument();
  });

  it('displays password visibility toggle buttons', () => {
    render(
      <PasswordChangeForm
        userId={userId}
        onSuccess={mockOnSuccess}
        onCancel={mockOnCancel}
      />
    );

    const toggleButtons = screen.getAllByLabelText(/toggle.*password visibility/i);
    expect(toggleButtons).toHaveLength(3);
  });

  it('shows password strength indicator when typing new password', async () => {
    const user = userEvent.setup();
    render(
      <PasswordChangeForm
        userId={userId}
        onSuccess={mockOnSuccess}
        onCancel={mockOnCancel}
      />
    );

    const newPasswordInput = screen.getByLabelText(/^new password$/i);
    await user.type(newPasswordInput, 'Test123!');

    await waitFor(() => {
      expect(screen.getByText(/password strength/i)).toBeInTheDocument();
    });
  });

  it('shows validation error when passwords do not match', async () => {
    const user = userEvent.setup();
    render(
      <PasswordChangeForm
        userId={userId}
        onSuccess={mockOnSuccess}
        onCancel={mockOnCancel}
      />
    );

    const newPasswordInput = screen.getByLabelText(/^new password$/i);
    const confirmPasswordInput = screen.getByLabelText(/confirm new password/i);

    await user.type(newPasswordInput, 'Test123!@#');
    await user.type(confirmPasswordInput, 'Different123!@#');
    await user.tab();

    await waitFor(() => {
      expect(screen.getByText(/passwords must match/i)).toBeInTheDocument();
    });
  });

  it('calls onCancel when cancel button is clicked', async () => {
    const user = userEvent.setup();
    render(
      <PasswordChangeForm
        userId={userId}
        onSuccess={mockOnSuccess}
        onCancel={mockOnCancel}
      />
    );

    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    await user.click(cancelButton);

    expect(mockOnCancel).toHaveBeenCalled();
  });
});
