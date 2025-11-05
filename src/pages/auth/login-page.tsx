/**
 * Login page component
 */

import { useNavigate, Link as RouterLink, useLocation } from 'react-router-dom';
import { Box, Container, Paper, Typography, Link } from '@mui/material';
import { useAuth } from '@/contexts/auth-context';
import { useToast } from '@/contexts/notification-context';
import { useApiErrorHandler } from '@/hooks/use-api-error-handler';
import { useOAuth } from '@/hooks/use-oauth';
import { LoginForm } from '@/components/features/auth';
import type { LoginFormData } from '@/utils/validation-schemas';

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isLoading } = useAuth();
  const { showSuccess } = useToast();
  const { handleError } = useApiErrorHandler();
  const { handleGoogleLogin, handleFacebookLogin } = useOAuth();

  const handleSubmit = async (data: LoginFormData) => {
    try {
      await login(data);
      showSuccess('Successfully logged in!');
      
      // Redirect to the page they were trying to access, or dashboard
      const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/dashboard';
      navigate(from, { replace: true });
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          py: 4,
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <Typography component="h1" variant="h4" gutterBottom>
            Sign In
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Welcome back! Please sign in to continue.
          </Typography>

          <Box sx={{ width: '100%' }}>
            <LoginForm
              onSubmit={handleSubmit}
              onGoogleLogin={handleGoogleLogin}
              onFacebookLogin={handleFacebookLogin}
              isLoading={isLoading}
            />
          </Box>

          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Don't have an account?{' '}
              <Link
                component={RouterLink}
                to="/register"
                underline="hover"
                color="primary"
              >
                Sign up
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}
