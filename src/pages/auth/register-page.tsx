/**
 * Registration page component
 */

import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { Box, Container, Paper, Typography, Link } from '@mui/material';
import { useAuth } from '@/contexts/auth-context';
import { useToast } from '@/contexts/notification-context';
import { useApiErrorHandler } from '@/hooks/use-api-error-handler';
import { RegisterForm } from '@/components/features/auth';
import type { RegisterData } from '@/types/user.types';

export function RegisterPage() {
  const navigate = useNavigate();
  const { register, isLoading } = useAuth();
  const { showSuccess } = useToast();
  const { handleError } = useApiErrorHandler();

  const handleSubmit = async (data: RegisterData) => {
    try {
      await register(data);
      showSuccess('Account created successfully! Welcome to Challenge Maker.');
      navigate('/dashboard');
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
            Create Account
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Join Challenge Maker to create and participate in tournaments.
          </Typography>

          <Box sx={{ width: '100%' }}>
            <RegisterForm onSubmit={handleSubmit} isLoading={isLoading} />
          </Box>

          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Already have an account?{' '}
              <Link
                component={RouterLink}
                to="/login"
                underline="hover"
                color="primary"
              >
                Sign in
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}
