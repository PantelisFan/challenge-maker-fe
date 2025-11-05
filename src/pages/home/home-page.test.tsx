import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { HomePage } from './home-page';
import { BrowserRouter } from 'react-router-dom';

// Mock the auth context
vi.mock('@/contexts/auth-context', () => ({
  useAuth: () => ({
    user: null,
    isAuthenticated: false,
    isLoading: false,
  }),
}));

describe('HomePage', () => {
  const renderHomePage = () => {
    return render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    );
  };

  it('renders the homepage with hero section', () => {
    renderHomePage();
    
    expect(screen.getByText('Welcome to Challenge Maker')).toBeInTheDocument();
    expect(screen.getByText('Create and manage tournaments with ease')).toBeInTheDocument();
  });

  it('displays login and sign up buttons when not authenticated', () => {
    renderHomePage();
    
    expect(screen.getAllByText(/login/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/sign up|get started/i).length).toBeGreaterThan(0);
  });

  it('displays features section', () => {
    renderHomePage();
    
    expect(screen.getByText('Why Choose Challenge Maker?')).toBeInTheDocument();
    expect(screen.getByText('Easy Tournament Creation')).toBeInTheDocument();
    expect(screen.getByText('Team Management')).toBeInTheDocument();
    expect(screen.getByText('Live Brackets')).toBeInTheDocument();
  });

  it('displays footer with copyright', () => {
    renderHomePage();
    
    const currentYear = new Date().getFullYear();
    expect(screen.getByText(new RegExp(`© ${currentYear} Challenge Maker`))).toBeInTheDocument();
  });
});
