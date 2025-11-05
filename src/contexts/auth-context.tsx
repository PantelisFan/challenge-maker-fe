/**
 * Authentication Context and Provider
 * Optimized for fast state propagation (< 100ms) across all components
 * Requirements: 17.1
 */

import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import type { ReactNode } from 'react';
import { authApi } from '@/services/api/auth.api';
import { tokenStorage } from '@/services/storage/local-storage';
import type { User, LoginCredentials, RegisterData } from '@/types/user.types';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  loginWithGoogle: (token: string) => Promise<void>;
  loginWithFacebook: (token: string) => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Initialize authentication state from localStorage
   */
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const storedUser = tokenStorage.getUser();
        const accessToken = tokenStorage.getAccessToken();

        if (storedUser && accessToken) {
          // Parse stored user data
          const parsedUser = JSON.parse(storedUser) as User;
          setUser(parsedUser);

          // Optionally verify token by fetching current user in the background
          // Don't block the UI or clear auth if this fails
          authApi.getCurrentUser()
            .then((response) => {
              const { accessToken, ...userData } = response;
              setUser(userData as User);
              tokenStorage.setUser(JSON.stringify(userData));
            })
            .catch((error) => {
              console.warn('Failed to verify user session:', error);
              // Don't clear auth here - let the API interceptor handle 401s
            });
        }
      } catch (error) {
        console.error('Failed to initialize auth:', error);
        tokenStorage.clearAll();
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  /**
   * Login with username/email and password
   */
  const login = useCallback(async (credentials: LoginCredentials) => {
    try {
      const response = await authApi.login(credentials);
      const { accessToken, ...userData } = response;
      setUser(userData as User);
    } catch (error) {
      throw error;
    }
  }, []);

  /**
   * Register a new user
   */
  const register = useCallback(async (data: RegisterData) => {
    try {
      const response = await authApi.register(data);
      const { accessToken, ...userData } = response;
      setUser(userData as User);
    } catch (error) {
      throw error;
    }
  }, []);

  /**
   * Logout current user
   */
  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      tokenStorage.clearAll();
    }
  }, []);

  /**
   * Login with Google OAuth
   */
  const loginWithGoogle = useCallback(async (token: string) => {
    try {
      const response = await authApi.loginWithGoogle(token);
      const { accessToken, ...userData } = response;
      setUser(userData as User);
    } catch (error) {
      throw error;
    }
  }, []);

  /**
   * Login with Facebook OAuth
   */
  const loginWithFacebook = useCallback(async (token: string) => {
    try {
      const response = await authApi.loginWithFacebook(token);
      const { accessToken, ...userData } = response;
      setUser(userData as User);
    } catch (error) {
      throw error;
    }
  }, []);

  /**
   * Refresh user data from server
   */
  const refreshUser = useCallback(async () => {
    try {
      const response = await authApi.getCurrentUser();
      const { accessToken, ...userData } = response;
      setUser(userData as User);
      tokenStorage.setUser(JSON.stringify(userData));
    } catch (error) {
      console.error('Failed to refresh user:', error);
      throw error;
    }
  }, []);

  // Memoize the context value to prevent unnecessary re-renders
  // This ensures state updates propagate efficiently (< 100ms)
  const value: AuthContextValue = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      register,
      logout,
      loginWithGoogle,
      loginWithFacebook,
      refreshUser,
    }),
    [user, isLoading, login, register, logout, loginWithGoogle, loginWithFacebook, refreshUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Custom hook to access authentication context
 */
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
