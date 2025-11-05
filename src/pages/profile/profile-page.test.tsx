import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ProfilePage } from './profile-page';
import { AuthProvider } from '@/contexts/auth-context';
import { NotificationProvider } from '@/contexts/notification-context';
import { BrowserRouter } from 'react-router-dom';

// Mock the auth context
vi.mock('@/contexts/auth-context', () => ({
  AuthProvider: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  useAuth: () => ({
    user: {
      id: '1',
      username: 'testuser',
      email: 'test@example.com',
      firstName: 'Test',
      lastName: 'User',
      role: 'user',
      createdAt: '2024-01-01T00:00:00Z',
    },
    isAuthenticated: true,
    isLoading: false,
    refreshUser: vi.fn(),
  }),
}));

// Mock the notification context
vi.mock('@/contexts/notification-context', () => ({
  NotificationProvider: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  useToast: () => ({
    showSuccess: vi.fn(),
    showError: vi.fn(),
  }),
}));

// Mock the user API
vi.mock('@/services/api/user.api', () => ({
  userApi: {
    update: vi.fn(),
    uploadAvatar: vi.fn(),
    changePassword: vi.fn(),
  },
}));

describe('ProfilePage', () => {
  const renderProfilePage = () => {
    return render(
      <BrowserRouter>
        <AuthProvider>
          <NotificationProvider>
            <ProfilePage />
          </NotificationProvider>
        </AuthProvider>
      </BrowserRouter>
    );
  };

  it('renders profile page with user information', () => {
    renderProfilePage();
    
    expect(screen.getByText('Profile')).toBeInTheDocument();
    expect(screen.getByText('Profile Information')).toBeInTheDocument();
    expect(screen.getByText('testuser')).toBeInTheDocument();
    expect(screen.getByText('test@example.com')).toBeInTheDocument();
  });

  it('displays edit profile button', () => {
    renderProfilePage();
    
    expect(screen.getByRole('button', { name: /edit profile/i })).toBeInTheDocument();
  });

  it('displays security section with change password button', () => {
    renderProfilePage();
    
    expect(screen.getByText('Security')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /change password/i })).toBeInTheDocument();
  });
});
