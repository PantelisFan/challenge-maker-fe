import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';

import { theme } from '@/styles/theme';
import { AuthProvider } from '@/contexts/auth-context';
import { NotificationProvider } from '@/contexts/notification-context';
import { PreferencesProvider } from '@/contexts/preferences-context';
import { ErrorBoundary } from '@/components/common/error-boundary';
import { AppRoutes } from '@/routes';
import '@/styles/global.css';

/**
 * Create React Query client with optimized caching configuration
 * Requirements: 17.2 - 5-minute staleTime for server data caching
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes - data is considered fresh for this duration
      gcTime: 10 * 60 * 1000, // 10 minutes - unused data is garbage collected after this
      refetchOnWindowFocus: false, // Prevent unnecessary refetches on window focus
      retry: 1, // Retry failed requests once
    },
  },
});

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <BrowserRouter>
            <PreferencesProvider>
              <AuthProvider>
                <NotificationProvider>
                  <AppRoutes />
                </NotificationProvider>
              </AuthProvider>
            </PreferencesProvider>
          </BrowserRouter>
        </ThemeProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
