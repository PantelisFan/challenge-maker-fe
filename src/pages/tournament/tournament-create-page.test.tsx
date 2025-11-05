import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TournamentCreatePage } from './tournament-create-page';
import { NotificationProvider } from '@/contexts/notification-context';

// Mock the hooks
const mockNavigate = vi.fn();
const mockMutate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock('@/hooks/use-create-tournament', () => ({
  useCreateTournament: () => ({
    mutate: mockMutate,
    isPending: false,
  }),
}));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false },
    mutations: { retry: false },
  },
});

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <QueryClientProvider client={queryClient}>
      <NotificationProvider>
        <BrowserRouter>{ui}</BrowserRouter>
      </NotificationProvider>
    </QueryClientProvider>
  );
}

describe('TournamentCreatePage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the tournament creation form', () => {
    renderWithProviders(<TournamentCreatePage />);
    
    expect(screen.getByRole('heading', { name: /create tournament/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/tournament name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /create tournament/i })).toBeInTheDocument();
  });

  it('displays all form sections', () => {
    renderWithProviders(<TournamentCreatePage />);
    
    // Basic Info section
    expect(screen.getByText(/basic information/i)).toBeInTheDocument();
    
    // Format section
    expect(screen.getByText(/tournament format/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/single elimination/i)).toBeInTheDocument();
    
    // Participants section
    expect(screen.getByRole('heading', { name: /participants/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/maximum participants/i)).toBeInTheDocument();
    
    // Schedule section
    expect(screen.getByText(/schedule/i)).toBeInTheDocument();
  });

  it('shows validation errors for required fields', async () => {
    const user = userEvent.setup();
    renderWithProviders(<TournamentCreatePage />);
    
    const nameInput = screen.getByLabelText(/tournament name/i);
    await user.clear(nameInput);
    
    // Submit the form to trigger validation
    const submitButton = screen.getByRole('button', { name: /create tournament/i });
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/tournament name is required/i)).toBeInTheDocument();
    });
  });

  it('validates minimum tournament name length', async () => {
    const user = userEvent.setup();
    renderWithProviders(<TournamentCreatePage />);
    
    const nameInput = screen.getByLabelText(/tournament name/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'AB');
    await user.click(screen.getByRole('button', { name: /create tournament/i }));
    
    await waitFor(() => {
      expect(screen.getByText(/name must be at least 3 characters/i)).toBeInTheDocument();
    });
  });

  it('allows selecting different tournament formats', async () => {
    const user = userEvent.setup();
    renderWithProviders(<TournamentCreatePage />);
    
    const doubleEliminationRadio = screen.getByLabelText(/double elimination/i);
    await user.click(doubleEliminationRadio);
    
    expect(doubleEliminationRadio).toBeChecked();
  });

  it('allows toggling team-based tournament', async () => {
    const user = userEvent.setup();
    renderWithProviders(<TournamentCreatePage />);
    
    const teamBasedSwitch = screen.getByLabelText(/team-based tournament/i);
    await user.click(teamBasedSwitch);
    
    expect(teamBasedSwitch).toBeChecked();
  });

  it('allows toggling third-place match', async () => {
    const user = userEvent.setup();
    renderWithProviders(<TournamentCreatePage />);
    
    const thirdPlaceSwitch = screen.getByLabelText(/include third-place match/i);
    await user.click(thirdPlaceSwitch);
    
    expect(thirdPlaceSwitch).toBeChecked();
  });

  it('validates max participants range', async () => {
    const user = userEvent.setup();
    renderWithProviders(<TournamentCreatePage />);
    
    const maxParticipantsInput = screen.getByLabelText(/maximum participants/i);
    await user.clear(maxParticipantsInput);
    await user.type(maxParticipantsInput, '1');
    
    // Submit the form to trigger validation
    const submitButton = screen.getByRole('button', { name: /create tournament/i });
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/must have at least 2 participants/i)).toBeInTheDocument();
    });
  });

  it('submits form with valid data', async () => {
    const user = userEvent.setup();
    const mockTournament = {
      id: '123',
      name: 'Test Tournament',
      format: 'single-elimination',
    };

    mockMutate.mockImplementation((data, { onSuccess }) => {
      onSuccess(mockTournament);
    });

    renderWithProviders(<TournamentCreatePage />);
    
    const nameInput = screen.getByLabelText(/tournament name/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'Test Tournament');
    
    const submitButton = screen.getByRole('button', { name: /create tournament/i });
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(mockMutate).toHaveBeenCalled();
    });
  });

  it('navigates to tournament detail page on successful creation', async () => {
    const user = userEvent.setup();
    const mockTournament = {
      id: '123',
      name: 'Test Tournament',
      format: 'single-elimination',
    };

    mockMutate.mockImplementation((data, { onSuccess }) => {
      onSuccess(mockTournament);
    });

    renderWithProviders(<TournamentCreatePage />);
    
    const nameInput = screen.getByLabelText(/tournament name/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'Test Tournament');
    
    const submitButton = screen.getByRole('button', { name: /create tournament/i });
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/tournaments/123');
    });
  });

  it('displays error notification on submission failure', async () => {
    const user = userEvent.setup();
    const mockError = new Error('Failed to create tournament');

    mockMutate.mockImplementation((data, { onError }) => {
      onError(mockError);
    });

    renderWithProviders(<TournamentCreatePage />);
    
    const nameInput = screen.getByLabelText(/tournament name/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'Test Tournament');
    
    const submitButton = screen.getByRole('button', { name: /create tournament/i });
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/failed to create tournament/i)).toBeInTheDocument();
    });
  });
});
