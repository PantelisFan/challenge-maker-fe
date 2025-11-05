/**
 * Axios client configuration with interceptors
 */

import axios, { AxiosError } from 'axios';
import type { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import type { ApiError } from '@/types/api.types';

// Create Axios instance with base configuration
const apiClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request interceptor to include authentication tokens in headers
 */
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Get token from localStorage
    const token = localStorage.getItem('accessToken');

    // Add token to Authorization header if it exists
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor for error handling and token refresh
 */
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: unknown) => void;
  reject: (reason?: unknown) => void;
}> = [];

const processQueue = (error: ApiError | null, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

apiClient.interceptors.response.use(
  (response) => {
    // Return the response data directly for successful requests
    return response;
  },
  async (error: AxiosError<ApiError>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    // Handle 401 Unauthorized - Try to refresh token
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // If already refreshing, queue this request
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${token}`;
            }
            return apiClient(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = localStorage.getItem('refreshToken');

      if (!refreshToken) {
        // No refresh token available, clear all auth data and redirect
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        
        // Store the current path to redirect back after login
        const currentPath = window.location.pathname;
        if (currentPath !== '/login' && currentPath !== '/register') {
          sessionStorage.setItem('redirectAfterLogin', currentPath);
        }
        
        window.location.href = '/login';
        return Promise.reject({
          status: 401,
          message: 'Your session has expired. Please log in again.',
        } as ApiError);
      }

      try {
        // Attempt to refresh the token
        const response = await axios.post<{ accessToken: string; refreshToken: string }>(
          `${apiClient.defaults.baseURL}/auth/refresh`,
          { refreshToken }
        );

        const { accessToken, refreshToken: newRefreshToken } = response.data;

        // Store new tokens
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', newRefreshToken);

        // Update the original request with new token
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        }

        processQueue(null, accessToken);
        isRefreshing = false;

        // Retry the original request
        return apiClient(originalRequest);
      } catch (refreshError) {
        // Refresh failed, clear all auth data and redirect
        processQueue(
          {
            status: 401,
            message: 'Your session has expired. Please log in again.',
          } as ApiError,
          null
        );
        isRefreshing = false;

        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        
        // Store the current path to redirect back after login
        const currentPath = window.location.pathname;
        if (currentPath !== '/login' && currentPath !== '/register') {
          sessionStorage.setItem('redirectAfterLogin', currentPath);
        }
        
        window.location.href = '/login';

        return Promise.reject({
          status: 401,
          message: 'Your session has expired. Please log in again.',
        } as ApiError);
      }
    }

    // Handle 403 Forbidden - Insufficient permissions
    if (error.response?.status === 403) {
      return Promise.reject({
        status: 403,
        message: 'You do not have permission to perform this action.',
        errors: error.response?.data?.errors,
      } as ApiError);
    }

    // Handle 500 Internal Server Error
    if (error.response?.status && error.response.status >= 500) {
      return Promise.reject({
        status: error.response.status,
        message: 'Server error. Please try again later.',
        errors: error.response?.data?.errors,
      } as ApiError);
    }

    // Handle other errors
    if (error.response?.data) {
      return Promise.reject({
        status: error.response.status || 500,
        message: error.response.data.message || 'An unexpected error occurred.',
        errors: error.response.data.errors,
      } as ApiError);
    }

    // Handle network errors
    if (error.message === 'Network Error' || !navigator.onLine) {
      return Promise.reject({
        status: 0,
        message: 'Unable to connect to the server. Please check your internet connection and try again.',
      } as ApiError);
    }

    // Handle timeout errors
    if (error.code === 'ECONNABORTED') {
      return Promise.reject({
        status: 0,
        message: 'The request took too long to complete. Please try again.',
      } as ApiError);
    }

    // Default error
    return Promise.reject({
      status: 0,
      message: error.message || 'An unexpected error occurred.',
    } as ApiError);
  }
);

export { apiClient };
