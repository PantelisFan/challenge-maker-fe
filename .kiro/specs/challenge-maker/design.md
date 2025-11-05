# Design Document - Challenge Maker Frontend

## Overview

The Challenge Maker frontend is a React-based single-page application (SPA) built with TypeScript that provides a comprehensive tournament management interface. The application follows modern React patterns with functional components, hooks, and a component-based architecture. It communicates with a NestJS backend API and implements responsive design for mobile, tablet, and desktop devices.

### Technology Stack

- **Framework**: React 18+ with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **UI Library**: Material-UI (MUI) v5 for consistent component design
- **Routing**: React Router v6 for client-side navigation
- **State Management**: 
  - React Context API for global state (auth, theme)
  - TanStack Query (React Query) for server state management
  - Local state with useState for component-specific state
- **Form Management**: React Hook Form with Yup validation
- **HTTP Client**: Axios for API communication
- **Styling**: Emotion (CSS-in-JS) with MUI theming

### Design Principles

1. **Component Composition**: Build complex UIs from small, reusable components
2. **Separation of Concerns**: Separate UI, business logic, and data fetching
3. **Type Safety**: Leverage TypeScript for compile-time error detection
4. **Performance First**: Implement code splitting, lazy loading, and memoization
5. **Accessibility**: WCAG 2.1 AA compliance with semantic HTML and ARIA labels
6. **Mobile-First**: Responsive design starting from mobile viewport
7. **User Feedback**: Clear loading states, error handling, and success notifications

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     React Application                        │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │    Pages     │  │  Components  │  │    Hooks     │     │
│  │  (Routes)    │  │   (UI/UX)    │  │   (Logic)    │     │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘     │
│         │                  │                  │              │
│         └──────────────────┴──────────────────┘              │
│                            │                                 │
│         ┌──────────────────┴──────────────────┐             │
│         │                                      │             │
│  ┌──────▼───────┐                    ┌────────▼────────┐   │
│  │   Contexts   │                    │  React Query    │   │
│  │ (Global State)│                   │ (Server State)  │   │
│  └──────────────┘                    └────────┬────────┘   │
│                                                │             │
│                                       ┌────────▼────────┐   │
│                                       │   API Services  │   │
│                                       │  (HTTP Client)  │   │
│                                       └────────┬────────┘   │
└────────────────────────────────────────────────┼────────────┘
                                                  │
                                       ┌──────────▼──────────┐
                                       │   Backend REST API  │
                                       │    (NestJS)         │
                                       └─────────────────────┘
```

 Match Components

**MatchDetail Component**
- Purpose: Detailed match information and result reporting
- Props: `matchId: string`
- Features:
  - Match header (participants, round, status)
  - Participant cards with avatars and team info
  - Score display/input (conditional on permissions)
  - Winner selection controls
  - Match metadata (dates, location)
  - Related matches (previous, next)
  - Result submission form

**MatchResultForm Component**
- Purpose: Report match results
- Props: `match: Match`, `onSubmit: (result: MatchResult) => void`
- State: `participant1Score`, `participant2Score`, `winnerId`
- Features:
  - Score inputs with validation (non-negative integers)
  - Winner selection (radio buttons or automatic based on scores)
  - Confirmation dialog
  - Submit button with loading state

#### 6. Team Components

**TeamCard Component**
- Purpose: Display team summary
- Props: `team: Team`, `onClick?: (team: Team) => void`
- Features:
  - Team name and avatar
  - Member count
  - Admin indicators
  - Participation statistics
  - Hover effect

**TeamForm Component**
- Purpose: Create/edit team
- Props: `team?: Team`, `onSubmit: (data: TeamFormData) => void`
- Features:
  - Team name input
  - Bio textarea
  - Member search and add interface
  - Admin assignment checkboxes
  - Avatar upload

**TeamDetail Component**
- Purpose: Comprehensive team information
- Props: `teamId: string`
- Features:
  - Team header with avatar and bio
  - Member list with roles
  - Add/remove member controls (for admins)
  - Tournament participation history
  - Team statistics
  - Edit button (for admins)

#### 7. Common Components

**Button Component**
- Purpose: Reusable button with variants
- Props: `variant: 'primary' | 'secondary' | 'text'`, `onClick`, `disabled`, `loading`, `children`
- Features:
  - Multiple style variants
  - Loading spinner state
  - Disabled state
  - Icon support

**Card Component**
- Purpose: Container with elevation and padding
- Props: `children`, `onClick?`, `elevation?`
- Features:
  - Consistent styling
  - Optional hover effect
  - Clickable variant

**Modal Component**
- Purpose: Dialog overlay for forms and confirmations
- Props: `isOpen`, `onClose`, `title`, `children`, `actions`
- Features:
  - Backdrop overlay
  - Close button
  - Header, body, footer sections
  - Responsive sizing
  - Focus trap

**Toast/Notification Component**
- Purpose: Temporary notification messages
- Props: `message`, `type: 'success' | 'error' | 'warning' | 'info'`, `duration`
- Features:
  - Auto-dismiss after duration
  - Close button
  - Color-coded by type
  - Icon indicator
  - Stacking for multiple notifications

**LoadingSpinner Component**
- Purpose: Loading indicator
- Props: `size?: 'small' | 'medium' | 'large'`, `fullScreen?: boolean`
- Features:
  - Circular spinner animation
  - Size variants
  - Full-screen overlay option

**ErrorBoundary Component**
- Purpose: Catch and display component errors
- Props: `children`, `fallback?: ReactNode`
- Features:
  - Error catching
  - Fallback UI display
  - Error logging
  - Reset functionality

### Custom Hooks

#### useAuth Hook
```typescript
interface UseAuthReturn {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  loginWithGoogle: () => Promise<void>;
  loginWithFacebook: () => Promise<void>;
}
```

#### useTournaments Hook
```typescript
interface UseTournamentsReturn {
  tournaments: Tournament[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}
```

#### useTournament Hook
```typescript
interface UseTournamentReturn {
  tournament: Tournament | null;
  isLoading: boolean;
  error: Error | null;
  updateTournament: (data: Partial<Tournament>) => Promise<void>;
  deleteTournament: () => Promise<void>;
  startTournament: () => Promise<void>;
  endTournament: () => Promise<void>;
}
```

#### useMatches Hook
```typescript
interface UseMatchesReturn {
  matches: Match[];
  isLoading: boolean;
  error: Error | null;
  reportResult: (matchId: string, result: MatchResult) => Promise<void>;
}
```

#### useTeams Hook
```typescript
interface UseTeamsReturn {
  teams: Team[];
  isLoading: boolean;
  error: Error | null;
  createTeam: (data: CreateTeamData) => Promise<Team>;
  updateTeam: (id: string, data: Partial<Team>) => Promise<void>;
  deleteTeam: (id: string) => Promise<void>;
}
```

#### useToast Hook
```typescript
interface UseToastReturn {
  showToast: (message: string, type: ToastType) => void;
  showSuccess: (message: string) => void;
  showError: (message: string) => void;
  showWarning: (message: string) => void;
  showInfo: (message: string) => void;
}
```

## Data Models

### TypeScript Interfaces

#### User Types
```typescript
interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  role: 'admin' | 'user';
  createdAt: string;
  updatedAt: string;
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterData {
  name: string;
  username: string;
  email: string;
  password: string;
}
```

#### Tournament Types
```typescript
type TournamentFormat = 'single-elimination' | 'double-elimination' | 'round-robin' | 'swiss';
type TournamentStatus = 'draft' | 'open' | 'active' | 'completed' | 'cancelled';

interface Tournament {
  id: string;
  name: string;
  description?: string;
  format: TournamentFormat;
  status: TournamentStatus;
  maxParticipants: number;
  isTeamBased: boolean;
  hasThirdPlaceMatch: boolean;
  seedingMethod: 'random' | 'manual' | 'ranked';
  registrationStartDate: string;
  registrationEndDate: string;
  startDate: string;
  endDate?: string;
  createdBy: string;
  participants: Participant[];
  createdAt: string;
  updatedAt: string;
}

interface Participant {
  id: string;
  tournamentId: string;
  userId?: string;
  teamId?: string;
  seed?: number;
  status: 'registered' | 'active' | 'eliminated' | 'winner';
}

interface TournamentFormData {
  name: string;
  description?: string;
  format: TournamentFormat;
  maxParticipants: number;
  isTeamBased: boolean;
  hasThirdPlaceMatch: boolean;
  seedingMethod: 'random' | 'manual' | 'ranked';
  registrationStartDate: Date;
  registrationEndDate: Date;
  startDate: Date;
}
```

#### Match Types
```typescript
type MatchStatus = 'not-started' | 'in-progress' | 'completed';

interface Match {
  id: string;
  tournamentId: string;
  round: number;
  matchNumber: number;
  participant1Id?: string;
  participant2Id?: string;
  participant1Score?: number;
  participant2Score?: number;
  winnerId?: string;
  status: MatchStatus;
  scheduledTime?: string;
  completedAt?: string;
  nextMatchId?: string;
  isThirdPlaceMatch: boolean;
}

interface MatchResult {
  participant1Score: number;
  participant2Score: number;
  winnerId: string;
}
```

#### Team Types
```typescript
interface Team {
  id: string;
  name: string;
  bio?: string;
  avatar?: string;
  members: TeamMember[];
  createdAt: string;
  updatedAt: string;
}

interface TeamMember {
  userId: string;
  role: 'admin' | 'member';
  joinedAt: string;
}

interface CreateTeamData {
  name: string;
  bio?: string;
  memberIds: string[];
  adminIds: string[];
}
```

#### API Response Types
```typescript
interface ApiResponse<T> {
  data: T;
  message?: string;
}

interface ApiError {
  status: number;
  message: string;
  errors?: Record<string, string[]>;
}

interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
```

## Error Handling

### Error Handling Strategy

1. **API Errors**: Caught by Axios interceptors and transformed into user-friendly messages
2. **Component Errors**: Caught by Error Boundaries with fallback UI
3. **Form Validation Errors**: Displayed inline with field-specific messages
4. **Network Errors**: Detected and displayed with retry options
5. **Authentication Errors**: Handled with automatic logout and redirect to login

### Error Boundary Implementation

```typescript
class ErrorBoundary extends Component<Props, State> {
  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log to error reporting service
    console.error('Error caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}
```

### API Error Handling

```typescript
// Axios response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear auth and redirect to login
      authService.logout();
      window.location.href = '/login';
    }
    
    if (error.response?.status === 403) {
      // Show permission denied message
      toast.error('You do not have permission to perform this action');
    }
    
    if (error.response?.status >= 500) {
      // Show server error message
      toast.error('Server error. Please try again later.');
    }
    
    return Promise.reject(error);
  }
);
```

### Form Validation

```typescript
// Yup schema example
const tournamentSchema = yup.object({
  name: yup.string()
    .required('Tournament name is required')
    .min(3, 'Name must be at least 3 characters')
    .max(100, 'Name must not exceed 100 characters'),
  format: yup.string()
    .oneOf(['single-elimination', 'double-elimination', 'round-robin', 'swiss'])
    .required('Format is required'),
  maxParticipants: yup.number()
    .required('Max participants is required')
    .min(2, 'Must have at least 2 participants')
    .max(256, 'Cannot exceed 256 participants'),
  registrationStartDate: yup.date()
    .required('Registration start date is required')
    .min(new Date(), 'Start date must be in the future'),
  registrationEndDate: yup.date()
    .required('Registration end date is required')
    .min(yup.ref('registrationStartDate'), 'End date must be after start date'),
});
```

## Testing Strategy

### Testing Approach

1. **Unit Tests**: Test individual components, hooks, and utility functions
2. **Integration Tests**: Test component interactions and data flow
3. **End-to-End Tests**: Test complete user workflows (optional, marked as such)

### Testing Tools

- **Jest**: Test runner and assertion library
- **React Testing Library**: Component testing with user-centric approach
- **MSW (Mock Service Worker)**: API mocking for tests
- **Testing Library User Event**: Simulate user interactions

### Test Coverage Goals

- **Components**: Focus on user interactions and rendering logic
- **Hooks**: Test data fetching, state management, and side effects
- **Utilities**: Test pure functions with various inputs
- **Forms**: Test validation and submission logic

### Example Test Structure

```typescript
describe('TournamentCard', () => {
  it('renders tournament information correctly', () => {
    const tournament = mockTournament();
    render(<TournamentCard tournament={tournament} />);
    
    expect(screen.getByText(tournament.name)).toBeInTheDocument();
    expect(screen.getByText(tournament.format)).toBeInTheDocument();
  });

  it('calls onClick when card is clicked', () => {
    const handleClick = jest.fn();
    const tournament = mockTournament();
    render(<TournamentCard tournament={tournament} onClick={handleClick} />);
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledWith(tournament);
  });
});
```

## Performance Optimization

### Optimization Strategies

1. **Code Splitting**: Lazy load route components to reduce initial bundle size
2. **Memoization**: Use React.memo, useMemo, and useCallback to prevent unnecessary re-renders
3. **Virtualization**: Implement virtual scrolling for large lists (participants, matches)
4. **Image Optimization**: Lazy load images and use appropriate formats (WebP)
5. **Bundle Analysis**: Monitor and optimize bundle size
6. **Caching**: Leverage React Query caching for API data

### Implementation Examples

```typescript
// Lazy loading routes
const TournamentPage = lazy(() => import('./pages/tournament/tournament-page'));
const TeamPage = lazy(() => import('./pages/team/team-page'));

// Memoized component
export const TournamentCard = memo(function TournamentCard({ tournament }: Props) {
  return <Card>{tournament.name}</Card>;
});

// Memoized computation
const sortedTournaments = useMemo(() => {
  return tournaments.sort((a, b) => a.name.localeCompare(b.name));
}, [tournaments]);

// Memoized callback
const handleClick = useCallback(() => {
  onTournamentSelect(tournament);
}, [tournament, onTournamentSelect]);
```

### React Query Configuration

```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});
```

## Responsive Design

### Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Responsive Patterns

1. **Mobile**: Single column, hamburger menu, vertical bracket/list view
2. **Tablet**: Two columns where appropriate, collapsible sidebar
3. **Desktop**: Multi-column layouts, full sidebar, horizontal bracket

### MUI Responsive Utilities

```typescript
// Responsive spacing
<Box sx={{ p: { xs: 2, sm: 3, md: 4 } }}>

// Responsive display
<Box sx={{ display: { xs: 'none', md: 'block' } }}>

// Responsive grid
<Grid container spacing={{ xs: 2, md: 3 }}>
```

## Accessibility

### Accessibility Features

1. **Semantic HTML**: Use appropriate HTML elements (nav, main, article, etc.)
2. **ARIA Labels**: Provide labels for interactive elements without visible text
3. **Keyboard Navigation**: Ensure all interactive elements are keyboard accessible
4. **Focus Management**: Visible focus indicators and logical tab order
5. **Color Contrast**: Maintain 4.5:1 contrast ratio for text
6. **Screen Reader Support**: Provide descriptive text for screen readers
7. **Form Labels**: Associate labels with inputs and provide error announcements

### Implementation Examples

```typescript
// ARIA label for icon button
<IconButton aria-label="Delete tournament" onClick={handleDelete}>
  <DeleteIcon />
</IconButton>

// Alt text for images
<img src={avatar} alt={`${user.name}'s profile picture`} />

// Accessible navigation
<nav aria-label="Main navigation">
  <ul>
    <li><a href="/tournaments">Tournaments</a></li>
  </ul>
</nav>

// Form accessibility
<TextField
  label="Tournament Name"
  error={!!errors.name}
  helperText={errors.name?.message}
  inputProps={{ 'aria-describedby': 'name-helper-text' }}
/>
```

## Security Considerations

### Security Measures

1. **Token Storage**: Store JWT tokens in HTTP-only cookies (handled by backend) or secure localStorage
2. **XSS Prevention**: React's built-in escaping prevents XSS attacks
3. **CSRF Protection**: Include CSRF tokens in API requests
4. **Input Validation**: Validate all user inputs on client and server
5. **HTTPS Only**: Enforce secure connections in production
6. **Dependency Security**: Regular security audits with npm audit
7. **Environment Variables**: Never commit secrets to version control

### Authentication Flow

```typescript
// Login flow
1. User submits credentials
2. Frontend sends POST to /auth/login
3. Backend validates and returns JWT tokens
4. Frontend stores tokens securely
5. Frontend includes token in Authorization header for subsequent requests
6. On token expiration, use refresh token to get new access token
7. On refresh token expiration, redirect to login
```

## Deployment

### Build Configuration

```typescript
// vite.config.ts
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          mui: ['@mui/material', '@emotion/react', '@emotion/styled'],
          query: ['@tanstack/react-query'],
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
});
```

### Environment Configuration

```typescript
// .env.development
VITE_API_URL=http://localhost:3000/api
VITE_GOOGLE_CLIENT_ID=your-google-client-id
VITE_FACEBOOK_APP_ID=your-facebook-app-id

// .env.production
VITE_API_URL=https://api.challengemaker.com
VITE_GOOGLE_CLIENT_ID=production-google-client-id
VITE_FACEBOOK_APP_ID=production-facebook-app-id
```

### Deployment Targets

- **Vercel**: Recommended for React apps with automatic deployments
- **Netlify**: Alternative with CI/CD integration
- **AWS S3 + CloudFront**: Static hosting with CDN
- **Docker**: Containerization with Nginx for serving static files

## Future Enhancements

### Planned Features

1. **WebSocket Integration**: Real-time tournament and match updates
2. **Dark Mode**: Theme toggle for light/dark color schemes
3. **Internationalization**: Multi-language support with react-i18next
4. **Advanced Bracket Visualization**: Interactive bracket editor with drag-and-drop
5. **Tournament Templates**: Pre-configured tournament setups
6. **Chat System**: In-app messaging for participants
7. **Live Streaming**: Integration with streaming platforms
8. **Mobile Apps**: Native iOS and Android applications
9. **Offline Support**: Progressive Web App with offline capabilities
10. **Advanced Analytics**: Detailed statistics and reporting dashboards

### Technical Debt Considerations

1. **Testing Coverage**: Increase test coverage to 80%+ for critical paths
2. **Performance Monitoring**: Implement performance tracking and monitoring
3. **Error Tracking**: Integrate error tracking service (e.g., Sentry)
4. **Documentation**: Maintain comprehensive component documentation
5. **Accessibility Audit**: Regular accessibility testing and improvements
6. **Bundle Size**: Continuous monitoring and optimization of bundle size
7. **Browser Compatibility**: Expand browser support and testing

## Conclusion

This design document provides a comprehensive blueprint for building the Challenge Maker frontend application. The architecture emphasizes modularity, type safety, performance, and user experience. By following React best practices and leveraging modern tools like TypeScript, Material-UI, and React Query, the application will be maintainable, scalable, and provide an excellent user experience across all devices.

The component-based architecture allows for incremental development, where each component can be built and tested independently before integration. The clear separation of concerns between UI components, business logic (hooks), and data fetching (React Query) ensures that the codebase remains organized and easy to navigate.

Key design decisions:
- **React Query for server state**: Simplifies data fetching, caching, and synchronization
- **Material-UI for UI components**: Provides consistent, accessible, and customizable components
- **TypeScript throughout**: Ensures type safety and better developer experience
- **Responsive-first design**: Mobile, tablet, and desktop support from the start
- **Accessibility compliance**: WCAG 2.1 AA standards for inclusive design
- **Performance optimization**: Code splitting, lazy loading, and memoization strategies

The implementation plan will build upon this design, breaking down the development into discrete, manageable tasks that can be executed incrementally.
