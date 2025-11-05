# Coding Standards & Best Practices - Challenge Maker Frontend

You are a senior React/TypeScript developer with expertise in modern React patterns, performance optimization, and clean code principles.

Generate code, corrections, and refactorings that comply with the basic principles and nomenclature outlined below.

## TypeScript & React General Guidelines

### Basic Principles

- Use English for all code and documentation
- Always declare types for props, state, and function parameters/returns
- Avoid using `any` - use `unknown` or proper types instead
- Create necessary types and interfaces
- Use JSDoc to document complex components and utility functions
- Use blank lines sparingly within functions to separate logical blocks
- One component per file (except for small, tightly coupled components)
- Export components as named exports (not default exports)

### Nomenclature

- Use PascalCase for components, types, and interfaces
- Use camelCase for variables, functions, and hooks
- Use kebab-case for file and directory names
- Use UPPERCASE for constants and environment variables
- Prefix custom hooks with `use` (e.g., `useAuth`, `useTournament`)
- Prefix boolean variables with `is`, `has`, `can`, `should` (e.g., `isLoading`, `hasError`)
- Use complete words instead of abbreviations (except standard ones like `id`, `url`, `api`)
- Event handlers should start with `handle` (e.g., `handleClick`, `handleSubmit`)
- Event handler props should start with `on` (e.g., `onClick`, `onSubmit`)

### File Naming Conventions

```
components/
  tournament-card.tsx          # Component file
  tournament-card.test.tsx     # Test file
  tournament-card.styles.ts    # Styled components (if separate)
  tournament-card.types.ts     # Type definitions (if complex)

hooks/
  use-tournament.ts            # Custom hook
  use-tournament.test.ts       # Hook test

utils/
  format-date.ts               # Utility function
  format-date.test.ts          # Utility test

types/
  tournament.types.ts          # Shared types
  api.types.ts                 # API types
```

## React Component Guidelines

### Component Structure

```typescript
// 1. Imports (grouped and sorted)
import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button, Card } from '@mui/material';

import { useTournament } from '@/hooks/use-tournament';
import { TournamentCard } from '@/components/tournament-card';
import { formatDate } from '@/utils/format-date';

import type { Tournament } from '@/types/tournament.types';

// 2. Types/Interfaces
interface TournamentListProps {
  userId: string;
  onTournamentSelect: (tournament: Tournament) => void;
}

// 3. Component
export function TournamentList({ userId, onTournamentSelect }: TournamentListProps) {
  // 3a. Hooks (in order: state, context, queries, effects)
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { tournaments, isLoading } = useTournament(userId);

  useEffect(() => {
    // Effect logic
  }, []);

  // 3b. Event handlers
  const handleSelect = (tournament: Tournament) => {
    setSelectedId(tournament.id);
    onTournamentSelect(tournament);
  };

  // 3c. Render helpers (if needed)
  const renderTournament = (tournament: Tournament) => (
    <TournamentCard key={tournament.id} tournament={tournament} onClick={handleSelect} />
  );

  // 3d. Early returns
  if (isLoading) return <div>Loading...</div>;
  if (!tournaments.length) return <div>No tournaments found</div>;

  // 3e. Main render
  return (
    <div>
      {tournaments.map(renderTournament)}
    </div>
  );
}
```

### Component Best Practices

- **Functional Components Only**: Use function components with hooks
- **Single Responsibility**: Each component should have one clear purpose
- **Small Components**: Aim for < 200 lines; extract smaller components if needed
- **Props Interface**: Always define explicit props interface
- **Destructure Props**: Destructure props in function signature
- **Default Props**: Use default parameters instead of `defaultProps`
- **Avoid Prop Drilling**: Use Context or state management for deeply nested props
- **Composition Over Inheritance**: Use composition patterns
- **Memoization**: Use `React.memo` for expensive components that re-render often
- **Key Props**: Always provide stable keys for lists (avoid index as key)

### Hooks Guidelines

#### Built-in Hooks

```typescript
// useState - for local component state
const [count, setCount] = useState<number>(0);
const [user, setUser] = useState<User | null>(null);

// useEffect - for side effects
useEffect(() => {
  // Effect logic
  return () => {
    // Cleanup
  };
}, [dependencies]);

// useMemo - for expensive computations
const sortedTournaments = useMemo(
  () => tournaments.sort((a, b) => a.name.localeCompare(b.name)),
  [tournaments]
);

// useCallback - for memoized callbacks
const handleSubmit = useCallback(
  (data: FormData) => {
    submitTournament(data);
  },
  [submitTournament]
);

// useRef - for DOM references or mutable values
const inputRef = useRef<HTMLInputElement>(null);
```

#### Custom Hooks

```typescript
// Custom hook for tournament data
export function useTournament(tournamentId: string) {
  const [tournament, setTournament] = useState<Tournament | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetchTournament(tournamentId)
      .then(setTournament)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, [tournamentId]);

  return { tournament, isLoading, error };
}
```

**Custom Hook Rules:**
- Start with `use` prefix
- Return object with named properties (not array)
- Handle loading and error states
- Clean up side effects
- Document complex hooks with JSDoc

## State Management

### Local State (useState)

Use for:
- Component-specific UI state (open/closed, selected item)
- Form input values
- Temporary data

```typescript
const [isOpen, setIsOpen] = useState(false);
const [selectedTab, setSelectedTab] = useState<number>(0);
```

### Context API

Use for:
- Authentication state
- Theme preferences
- User settings
- Global UI state

```typescript
// auth-context.tsx
interface AuthContextValue {
  user: User | null;
  login: (credentials: Credentials) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (credentials: Credentials) => {
    const user = await authService.login(credentials);
    setUser(user);
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
```

### React Query (Server State)

Use for:
- API data fetching
- Server state caching
- Background refetching
- Optimistic updates

```typescript
// hooks/use-tournaments.ts
export function useTournaments() {
  return useQuery({
    queryKey: ['tournaments'],
    queryFn: () => tournamentApi.getAll(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useTournament(id: string) {
  return useQuery({
    queryKey: ['tournament', id],
    queryFn: () => tournamentApi.getById(id),
    enabled: !!id,
  });
}

export function useCreateTournament() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: tournamentApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
    },
  });
}
```

## Styling Guidelines

### Material-UI (MUI)

```typescript
// Using sx prop for one-off styles
<Box
  sx={{
    display: 'flex',
    gap: 2,
    p: 3,
    bgcolor: 'background.paper',
    borderRadius: 1,
  }}
>
  Content
</Box>

// Using styled components for reusable styles
import { styled } from '@mui/material/styles';

const StyledCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.shape.borderRadius,
  '&:hover': {
    boxShadow: theme.shadows[4],
  },
}));
```

### CSS Modules (if used)

```typescript
// tournament-card.module.css
.card {
  padding: 1rem;
  border-radius: 8px;
}

.card:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

// tournament-card.tsx
import styles from './tournament-card.module.css';

export function TournamentCard() {
  return <div className={styles.card}>Content</div>;
}
```

### Styling Best Practices

- Use theme values for colors, spacing, and typography
- Avoid inline styles except for dynamic values
- Use responsive design utilities
- Follow mobile-first approach
- Maintain consistent spacing (8px grid)
- Use semantic color names from theme

## Form Handling

### React Hook Form

```typescript
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object({
  name: yup.string().required('Name is required').min(3, 'Minimum 3 characters'),
  email: yup.string().email('Invalid email').required('Email is required'),
  format: yup.string().oneOf(['single-elimination', 'double-elimination']),
});

type FormData = yup.InferType<typeof schema>;

export function TournamentForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    await createTournament(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <TextField
        {...register('name')}
        label="Tournament Name"
        error={!!errors.name}
        helperText={errors.name?.message}
      />
      <Button type="submit" disabled={isSubmitting}>
        Create Tournament
      </Button>
    </form>
  );
}
```

## Error Handling

### Error Boundaries

```typescript
import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || <div>Something went wrong</div>;
    }

    return this.props.children;
  }
}
```

### API Error Handling

```typescript
// utils/api-error.ts
export class ApiError extends Error {
  constructor(
    public status: number,
    public message: string,
    public data?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// hooks/use-error-handler.ts
export function useErrorHandler() {
  const showToast = useToast();

  return useCallback((error: unknown) => {
    if (error instanceof ApiError) {
      showToast(error.message, 'error');
    } else if (error instanceof Error) {
      showToast(error.message, 'error');
    } else {
      showToast('An unexpected error occurred', 'error');
    }
  }, [showToast]);
}
```

## Performance Optimization

### Memoization

```typescript
// Memoize expensive computations
const sortedData = useMemo(() => {
  return data.sort((a, b) => a.name.localeCompare(b.name));
}, [data]);

// Memoize callbacks to prevent re-renders
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);

// Memoize components
export const TournamentCard = memo(function TournamentCard({ tournament }: Props) {
  return <Card>{tournament.name}</Card>;
});
```

### Code Splitting

```typescript
// Lazy load routes
const TournamentPage = lazy(() => import('./pages/tournament-page'));
const TeamPage = lazy(() => import('./pages/team-page'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/tournament/:id" element={<TournamentPage />} />
        <Route path="/team/:id" element={<TeamPage />} />
      </Routes>
    </Suspense>
  );
}
```

## Testing

### Component Testing

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { TournamentCard } from './tournament-card';

describe('TournamentCard', () => {
  const mockTournament = {
    id: '1',
    name: 'Test Tournament',
    format: 'single-elimination',
  };

  it('renders tournament name', () => {
    render(<TournamentCard tournament={mockTournament} />);
    expect(screen.getByText('Test Tournament')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<TournamentCard tournament={mockTournament} onClick={handleClick} />);
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledWith(mockTournament);
  });
});
```

### Hook Testing

```typescript
import { renderHook, waitFor } from '@testing-library/react';
import { useTournament } from './use-tournament';

describe('useTournament', () => {
  it('fetches tournament data', async () => {
    const { result } = renderHook(() => useTournament('1'));

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.tournament).toBeDefined();
  });
});
```

## Accessibility

- Use semantic HTML elements
- Provide ARIA labels for interactive elements
- Ensure keyboard navigation works
- Maintain focus management
- Provide alt text for images
- Use sufficient color contrast
- Test with screen readers

```typescript
<button
  aria-label="Delete tournament"
  onClick={handleDelete}
>
  <DeleteIcon />
</button>

<img src={avatar} alt={`${user.name}'s avatar`} />

<nav aria-label="Main navigation">
  <ul>
    <li><a href="/tournaments">Tournaments</a></li>
  </ul>
</nav>
```

## Code Organization

- Group related files in feature folders
- Use barrel exports (index.ts) for cleaner imports
- Separate business logic from UI components
- Keep components focused and small
- Extract reusable logic into custom hooks
- Use absolute imports with path aliases (@/)

## Comments and Documentation

- Write self-documenting code with clear names
- Add comments for complex logic only
- Use JSDoc for public APIs and complex functions
- Document props with TypeScript types
- Add README files for complex features
- Keep comments up to date with code changes
