# Implementation Plan - Challenge Maker Frontend

This implementation plan breaks down the Challenge Maker frontend development into discrete, actionable coding tasks. Each task builds incrementally on previous work, ensuring a systematic approach to building the complete application.

## Task List

- [x] 1. Project Setup and Configuration
  - Initialize Vite React TypeScript project with proper configuration
  - Install and configure core dependencies (React Router, Material-UI, React Query, Axios, React Hook Form, Yup)
  - Set up path aliases (@/) in tsconfig.json and vite.config.ts
  - Create directory structure (components, pages, hooks, contexts, services, types, utils, styles, routes)
  - Configure ESLint and Prettier with project-specific rules
  - Create .env files for development and production environments
  - Set up MUI theme configuration with color palette, typography, and spacing
  - _Requirements: 20.1, 20.2, 20.3, 20.4, 20.5_

- [x] 2. Type Definitions and API Client Setup
  - Create TypeScript interfaces for User, Tournament, Match, Team, and Participant types in types/ directory
  - Create API response types (ApiResponse, ApiError, PaginatedResponse)
  - Implement Axios client configuration with base URL and interceptors in services/api/client.ts
  - Add request interceptor to include authentication tokens in headers
  - Add response interceptor for error handling (401, 403, 500 status codes)
  - Create API service modules for auth, tournament, team, and match endpoints
  - _Requirements: 14.1, 14.2, 14.4, 14.5_

- [x] 3. Authentication Context and Services
  - Create AuthContext with user state, authentication methods, and loading state
  - Implement AuthProvider component with login, register, logout, and OAuth methods
  - Create useAuth custom hook for consuming authentication context
  - Implement token storage utilities in services/storage/local-storage.ts
  - Create auth API service with login, register, logout, and OAuth endpoints
  - Add token refresh logic for automatic token renewal
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 2.1_

- [x] 4. Routing and Navigation Setup
  - Create route path constants in routes/route-paths.ts
  - Implement ProtectedRoute component for authentication guards
  - Set up main route configuration with React Router in routes/index.tsx
  - Create lazy-loaded route components for code splitting
  - Implement navigation guards for protected routes (redirect to login if not authenticated)
  - Add route-based page title updates
  - _Requirements: 13.1, 13.2, 13.3, 13.4, 13.5_

- [x] 5. Common UI Components
- [x] 5.1 Create Button component with variants (primary, secondary, text), loading state, and disabled state
  - _Requirements: 20.4_

- [x] 5.2 Create Card component with elevation, hover effects, and optional onClick handler
  - _Requirements: 20.3_

- [x] 5.3 Create Modal component with backdrop, header, body, footer, and close functionality
  - _Requirements: 15.1, 15.2_

- [x] 5.4 Create LoadingSpinner component with size variants and full-screen option
  - _Requirements: 12.1, 12.2_

- [x] 5.5 Create Toast/Notification component with auto-dismiss and type variants (success, error, warning, info)
  - _Requirements: 12.3, 12.4_

- [x] 5.6 Create ErrorBoundary component to catch and display component errors
  - _Requirements: 14.3_

- [x] 5.7 Write unit tests for common components (Button, Card, Modal, LoadingSpinner)
  - _Requirements: 20.1, 20.2_

- [x] 6. Notification Context and Toast Hook
  - Create NotificationContext for managing toast notifications
  - Implement NotificationProvider with notification queue and auto-dismiss logic
  - Create useToast custom hook with showSuccess, showError, showWarning, showInfo methods
  - Integrate toast notifications with API error handling
  - _Requirements: 12.3, 12.4, 14.1_

- [x] 7. Layout Components
- [x] 7.1 Create Header component with logo, navigation links, user menu dropdown, and responsive hamburger menu
  - _Requirements: 13.5, 10.1_

- [x] 7.2 Create Sidebar component with collapsible navigation and active state indicators
  - _Requirements: 13.5, 10.2_

- [x] 7.3 Create PageLayout component as wrapper with header, sidebar, and content area
  - _Requirements: 10.1, 10.2, 10.3_

- [x] 7.4 Implement responsive behavior for layout components (mobile hamburger, tablet collapsible sidebar, desktop full sidebar)
  - _Requirements: 10.1, 10.2, 10.3, 10.4_

- [x] 7.5 Write unit tests for layout components
  - _Requirements: 10.1, 10.2, 10.3_

- [x] 8. Authentication Pages and Forms
- [x] 8.1 Create LoginForm component with email/password inputs, validation, and social login buttons
  - _Requirements: 1.1, 1.2, 11.1, 11.2, 11.3, 11.4, 11.5_

- [x] 8.2 Create RegisterForm component with multi-field form, password strength indicator, and validation
  - _Requirements: 1.1, 11.1, 11.2, 11.3, 11.4, 11.5_

- [x] 8.3 Create LoginPage and RegisterPage components integrating forms with AuthContext
  - _Requirements: 1.1, 1.2, 1.3, 1.4_

- [x] 8.4 Implement OAuth flow handlers for Google and Facebook login
  - _Requirements: 1.3, 1.4_

- [x] 8.5 Add form validation schemas using Yup for login and registration forms
  - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5_

- [x] 8.6 Write integration tests for authentication flows
  - _Requirements: 1.1, 1.2, 1.3, 1.4_

- [x] 9. User Profile Management
- [x] 9.1 Create ProfilePage component displaying user information with edit mode toggle
  - _Requirements: 2.1, 2.2_

- [x] 9.2 Implement profile edit form with validation for name, username, email, and avatar upload
  - _Requirements: 2.2, 2.3, 2.4, 11.1, 11.2_

- [x] 9.3 Create password change form with current password verification
  - _Requirements: 2.5_

- [x] 9.4 Implement avatar upload functionality with file type and size validation
  - _Requirements: 2.4_

- [x] 9.5 Add success/error notifications for profile updates
  - _Requirements: 2.3, 12.3, 12.4_

- [x] 9.6 Write unit tests for profile components and forms
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

- [x] 10. Tournament API Services and Hooks
- [x] 10.1 Create tournament API service with getAll, getById, create, update, delete, start, end methods
  - _Requirements: 3.1, 4.4, 18.5_

- [x] 10.2 Implement useTournaments hook using React Query for fetching tournament list with caching
  - _Requirements: 3.1, 17.2, 17.3_

- [x] 10.3 Implement useTournament hook for fetching single tournament details
  - _Requirements: 3.4, 17.2, 17.3_

- [x] 10.4 Create useCreateTournament mutation hook with cache invalidation
  - _Requirements: 4.4, 17.3_

- [x] 10.5 Create useUpdateTournament and useDeleteTournament mutation hooks
  - _Requirements: 17.3_

- [x] 10.6 Create useTournamentActions hook for start and end tournament operations
  - _Requirements: 18.5_

- [x] 10.7 Write unit tests for tournament hooks with MSW for API mocking
  - _Requirements: 3.1, 4.4, 17.2, 17.3_

- [x] 11. Tournament List and Discovery
- [x] 11.1 Create TournamentCard component displaying tournament summary with format badge, status, and participant count
  - _Requirements: 3.1, 20.2_

- [x] 11.2 Create TournamentListPage with grid layout of tournament cards
  - _Requirements: 3.1, 3.4_

- [x] 11.3 Implement search functionality with debounced input (300ms delay)
  - _Requirements: 3.2, 19.1_

- [x] 11.4 Add filter controls for status, format, and date range
  - _Requirements: 3.3, 19.3, 19.4_

- [x] 11.5 Implement pagination for tournament list (20 items per page)
  - _Requirements: 3.5_

- [x] 11.6 Add empty state message when no tournaments match filters
  - _Requirements: 19.5_

- [x] 11.7 Implement responsive grid layout (1 column mobile, 2 columns tablet, 3 columns desktop)
  - _Requirements: 10.1, 10.2, 10.3_

- [x] 11.8 Write integration tests for tournament list with search and filters
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [x] 12. Tournament Creation Form
- [x] 12.1 Create TournamentForm component with multi-section layout (Basic Info, Format, Participants, Dates)
  - _Requirements: 4.2, 4.3_

- [x] 12.2 Implement format selector with visual icons for each tournament format
  - _Requirements: 4.3_

- [x] 12.3 Add form fields for name, description, max participants, team mode toggle, third-place match toggle
  - _Requirements: 4.2, 4.3_

- [x] 12.4 Implement date pickers for registration and start dates with validation
  - _Requirements: 4.2, 11.1, 11.2_

- [x] 12.5 Create Yup validation schema for tournament form with all field rules
  - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5_

- [x] 12.6 Add inline error messages for validation failures
  - _Requirements: 4.5, 11.2, 11.5_

- [x] 12.7 Implement form submission with loading state and success/error notifications
  - _Requirements: 4.4, 12.2, 12.3, 12.4_

- [x] 12.8 Create TournamentCreatePage integrating the form with navigation on success
  - _Requirements: 4.1, 4.2, 4.4_

- [x] 12.9 Write integration tests for tournament creation flow
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [x] 13. Tournament Detail Page
- [x] 13.1 Create TournamentDetailPage with tab navigation (Overview, Bracket, Participants, Matches, Stats)
  - _Requirements: 3.4, 6.1_

- [x] 13.2 Implement Overview tab displaying tournament information, description, dates, and status
  - _Requirements: 18.1, 18.2_

- [x] 13.3 Add tournament header with name, format badge, status indicator, and action buttons
  - _Requirements: 3.4, 20.2_

- [x] 13.4 Implement conditional rendering of Register/Unregister button based on user registration status
  - _Requirements: 5.1, 5.5_

- [x] 13.5 Add admin controls (Edit, Start, End, Delete) visible only to tournament creator or admins
  - _Requirements: 4.1_

- [x] 13.6 Create Participants tab with searchable participant list
  - _Requirements: 19.1_

- [x] 13.7 Create Matches tab with filterable match list
  - _Requirements: 19.3_

- [x] 13.8 Write integration tests for tournament detail page with different user roles
  - _Requirements: 3.4, 5.1, 5.5_

- [x] 14. Tournament Registration
- [x] 14.1 Create registration modal with individual/team selection options
  - _Requirements: 5.2, 5.3_

- [x] 14.2 Implement team selection dropdown showing user's teams
  - _Requirements: 5.3_

- [x] 14.3 Create registration API service methods (register, unregister)
  - _Requirements: 5.4_

- [x] 14.4 Implement useRegisterTournament mutation hook with cache invalidation
  - _Requirements: 5.4, 17.3_

- [x] 14.5 Add registration confirmation notification and participant list update
  - _Requirements: 5.4, 12.3_

- [x] 14.6 Implement unregister functionality with confirmation dialog
  - _Requirements: 5.5_

- [x] 14.7 Write integration tests for tournament registration flow
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

- [x] 15. Match API Services and Hooks
- [x] 15.1 Create match API service with getAll, getById, reportResult methods
  - _Requirements: 7.3, 7.4_

- [x] 15.2 Implement useMatches hook for fetching tournament matches
  - _Requirements: 6.1, 17.2_

- [x] 15.3 Implement useMatch hook for fetching single match details
  - _Requirements: 7.1, 17.2_

- [x] 15.4 Create useReportMatchResult mutation hook with bracket update logic
  - _Requirements: 7.3, 7.4, 17.3_

- [x] 15.5 Write unit tests for match hooks
  - _Requirements: 7.1, 7.3, 7.4_

- [x] 16. Match Components
- [x] 16.1 Create MatchNode component for bracket display with participant slots, scores, and status indicator
  - _Requirements: 6.2, 6.4, 20.2_

- [x] 16.2 Create MatchDetail component displaying comprehensive match information
  - _Requirements: 7.1_

- [x] 16.3 Create MatchResultForm component with score inputs and winner selection
  - _Requirements: 7.2, 7.3, 11.1, 11.2_

- [x] 16.4 Implement form validation for match results (non-negative integers)
  - _Requirements: 7.2, 7.5, 11.1, 11.2_

- [x] 16.5 Add permission checks for result reporting (admin or authorized participant)
  - _Requirements: 7.1_

- [x] 16.6 Implement result submission with success notification and bracket update
  - _Requirements: 7.3, 7.4, 12.3_

- [x] 16.7 Write unit tests for match components
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

- [x] 17. Bracket Visualization
- [x] 17.1 Create BracketVisualization component with SVG-based rendering
  - _Requirements: 6.1, 6.2_

- [x] 17.2 Implement bracket layout algorithm for single elimination format (tree structure)
  - _Requirements: 6.1, 6.2_

- [x] 17.3 Add connector lines between match nodes with proper positioning
  - _Requirements: 6.2_

- [x] 17.4 Implement round labels (Round 1, Quarterfinals, Semifinals, Finals)
  - _Requirements: 6.2_

- [x] 17.5 Add zoom and pan controls for large brackets (more than 16 matches)
  - _Requirements: 6.3_

- [x] 17.6 Implement third-place match positioning separate from main bracket
  - _Requirements: 6.5_

- [x] 17.7 Add click handlers on match nodes to show match details
  - _Requirements: 6.4_

- [x] 17.8 Implement responsive bracket layout (horizontal desktop, vertical/list mobile)
  - _Requirements: 10.1, 10.2, 10.3, 10.4_

- [x] 17.9 Add status color coding for match nodes (gray: not started, blue: in progress, green: completed)
  - _Requirements: 6.2, 20.2_

- [x] 17.10 Write integration tests for bracket visualization with different tournament sizes
  - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

- [x] 18. Team API Services and Hooks
- [x] 18.1 Create team API service with getAll, getById, create, update, delete, addMember, removeMember methods
  - _Requirements: 8.2, 8.3, 8.4_

- [x] 18.2 Implement useTeams hook for fetching team list
  - _Requirements: 8.5, 17.2_

- [x] 18.3 Implement useTeam hook for fetching single team details
  - _Requirements: 8.3, 17.2_

- [x] 18.4 Create useCreateTeam, useUpdateTeam, useDeleteTeam mutation hooks
  - _Requirements: 8.2, 8.3, 17.3_

- [x] 18.5 Create useTeamMembers hook for managing team member operations
  - _Requirements: 8.4, 17.3_

- [x] 18.6 Write unit tests for team hooks
  - _Requirements: 8.2, 8.3, 8.4, 8.5_

- [x] 19. Team Management Components
- [x] 19.1 Create TeamCard component displaying team summary with member count and avatar
  - _Requirements: 8.5, 20.2_

- [x] 19.2 Create TeamListPage with grid of team cards and search functionality
  - _Requirements: 8.5, 19.1_

- [x] 19.3 Create TeamForm component for creating/editing teams with member search
  - _Requirements: 8.1, 8.2, 11.1, 11.2_

- [x] 19.4 Implement user search functionality for adding team members
  - _Requirements: 8.2, 19.1_

- [x] 19.5 Create TeamDetailPage displaying roster, statistics, and admin controls
  - _Requirements: 8.3, 8.4_

- [x] 19.6 Implement add/remove member controls visible only to team admins
  - _Requirements: 8.4_

- [x] 19.7 Add team creation page with form integration
  - _Requirements: 8.1, 8.2_

- [x] 19.8 Write integration tests for team management flows
  - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

- [x] 20. Dashboard and Home Page
- [x] 20.1 Create DashboardPage with sections for active, upcoming, and completed tournaments
  - _Requirements: 9.1, 9.2_

- [x] 20.2 Add quick action buttons for creating tournaments, creating teams, and browsing tournaments
  - _Requirements: 9.2_

- [x] 20.3 Implement personal statistics display (tournaments played, matches won, win rate)
  - _Requirements: 9.3_

- [x] 20.4 Create recent activity feed showing tournament and match updates
  - _Requirements: 9.5_

- [x] 20.5 Add tournament cards in dashboard with click navigation to detail pages
  - _Requirements: 9.4_

- [x] 20.6 Implement responsive dashboard layout (single column mobile, multi-column desktop)
  - _Requirements: 10.1, 10.2, 10.3_

- [x] 20.7 Write integration tests for dashboard with different user states
  - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_

- [x] 21. Tournament Statistics
- [x] 21.1 Create TournamentStats component with completion percentage progress bar
  - _Requirements: 18.1, 18.4_

- [x] 21.2 Add metric cards for total participants, matches completed, in progress, and remaining
  - _Requirements: 18.2_

- [x] 21.3 Implement winner display with prominent styling and trophy icon
  - _Requirements: 18.3_

- [x] 21.4 Add visual progress bar for tournament completion
  - _Requirements: 18.4_

- [x] 21.5 Implement automatic statistics refresh when data updates (within 2 seconds)
  - _Requirements: 18.5_

- [x] 21.6 Write unit tests for statistics calculations and display
  - _Requirements: 18.1, 18.2, 18.3, 18.4, 18.5_

- [x] 22. Search and Filter Enhancements
- [x] 22.1 Implement debounced search input hook (300ms delay) for reusable search functionality
  - _Requirements: 19.1_

- [x] 22.2 Add search result highlighting for matching text
  - _Requirements: 19.2_

- [x] 22.3 Implement multi-filter combination logic with AND operator
  - _Requirements: 19.3_

- [x] 22.4 Add clear filters button to reset to default view
  - _Requirements: 19.4_

- [x] 22.5 Create empty state component with suggestions for no results
  - _Requirements: 19.5_

- [x] 22.6 Write unit tests for search and filter utilities
  - _Requirements: 19.1, 19.2, 19.3, 19.4, 19.5_

- [x] 23. Performance Optimization
- [x] 23.1 Implement code splitting for all route components using React.lazy
  - _Requirements: 16.3_

- [x] 23.2 Add React.memo to expensive components (TournamentCard, MatchNode, TeamCard)
  - _Requirements: 16.5_

- [x] 23.3 Implement virtualization for large lists (tournament participants, match lists)
  - _Requirements: 16.2_

- [x] 23.4 Add lazy loading for images with intersection observer
  - _Requirements: 16.4_

- [x] 23.5 Configure React Query with appropriate staleTime and cacheTime
  - _Requirements: 17.2_

- [x] 23.6 Implement useMemo for expensive computations (sorting, filtering)
  - _Requirements: 16.5_

- [x] 23.7 Add useCallback for event handlers passed as props
  - _Requirements: 16.5_

- [x] 23.8 Perform bundle analysis and optimize bundle size below 300KB
  - _Requirements: 16.3_

- [ ]* 24. Accessibility Enhancements
- [ ]* 24.1 Add ARIA labels to all interactive elements without visible text
  - _Requirements: 15.1_

- [ ]* 24.2 Implement keyboard navigation support with visible focus indicators
  - _Requirements: 15.2_

- [ ]* 24.3 Verify color contrast ratios meet 4.5:1 minimum for all text
  - _Requirements: 15.3_

- [ ]* 24.4 Add descriptive alt text for all meaningful images
  - _Requirements: 15.4_

- [ ]* 24.5 Associate form labels with inputs and add error announcements for screen readers
  - _Requirements: 15.5_

- [ ]* 24.6 Implement focus management for modals and page transitions
  - _Requirements: 15.2_

- [ ]* 24.7 Perform accessibility audit with automated tools and manual testing
  - _Requirements: 15.1, 15.2, 15.3, 15.4, 15.5_

- [x] 25. Loading States and User Feedback
- [x] 25.1 Add loading indicators for all data fetching operations (display within 200ms)
  - _Requirements: 12.1_

- [x] 25.2 Implement skeleton screens for tournament list and detail pages during loading
  - _Requirements: 12.5_

- [x] 25.3 Add disabled state and loading spinner to form submit buttons
  - _Requirements: 12.2_

- [x] 25.4 Implement success notifications with 3-second auto-dismiss
  - _Requirements: 12.3_

- [x] 25.5 Implement error notifications with 5-second auto-dismiss
  - _Requirements: 12.4_

- [x] 25.6 Write integration tests for loading states and notifications
  - _Requirements: 12.1, 12.2, 12.3, 12.4, 12.5_

- [x] 26. Error Handling and Recovery
- [x] 26.1 Implement global error boundary at app root level
  - _Requirements: 14.3_

- [x] 26.2 Create user-friendly error messages for common API error status codes
  - _Requirements: 14.1_

- [x] 26.3 Add network error detection with retry option
  - _Requirements: 14.2_

- [x] 26.4 Implement actionable error messages with guidance (Try again, Contact support)
  - _Requirements: 14.4_

- [x] 26.5 Add automatic logout and redirect on 401 authentication errors
  - _Requirements: 14.5_

- [x] 26.6 Write integration tests for error scenarios and recovery flows
  - _Requirements: 14.1, 14.2, 14.3, 14.4, 14.5_

- [x] 27. Theme and Styling Consistency
- [x] 27.1 Configure MUI theme with project color palette, typography, and spacing
  - _Requirements: 20.1, 20.5_

- [x] 27.2 Create color-coded status badges (green: success, yellow: pending, red: error, blue: info)
  - _Requirements: 20.2_

- [x] 27.3 Apply consistent border radius (8px) and elevation shadows to cards and containers
  - _Requirements: 20.3_

- [x] 27.4 Implement smooth hover transitions (200ms) for interactive elements
  - _Requirements: 20.4_

- [x] 27.5 Apply 8-pixel grid system for consistent spacing throughout application
  - _Requirements: 20.5_

- [x] 27.6 Perform visual consistency audit across all pages and components
  - _Requirements: 20.1, 20.2, 20.3, 20.4, 20.5_

- [x] 28. State Management Optimization
- [x] 28.1 Ensure authentication state updates propagate to all components within 100ms
  - _Requirements: 17.1_

- [x] 28.2 Configure React Query caching with 5-minute staleTime for server data
  - _Requirements: 17.2_

- [x] 28.3 Implement cache invalidation for mutations with automatic refetch
  - _Requirements: 17.3_

- [x] 28.4 Ensure single data fetch for shared data across multiple components
  - _Requirements: 17.4_

- [x] 28.5 Implement user preferences persistence to local storage
  - _Requirements: 17.5_

- [ ]* 28.6 Write integration tests for state management and caching behavior
  - _Requirements: 17.1, 17.2, 17.3, 17.4, 17.5_

- [-] 29. Final Integration and Polish
- [ ] 29.1 Verify all routes are properly configured and navigation works correctly
  - _Requirements: 13.1, 13.2, 13.3, 13.4, 13.5_

- [ ] 29.2 Test responsive design across mobile (< 768px), tablet (768-1024px), and desktop (> 1024px) breakpoints
  - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5_

- [ ] 29.3 Verify all forms have proper validation and error handling
  - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5_

- [ ] 29.4 Test complete user workflows (registration, tournament creation, match reporting)
  - _Requirements: 1.1, 4.1, 7.1_

- [ ] 29.5 Verify performance metrics meet targets (FCP < 1.5s, bundle < 300KB)
  - _Requirements: 16.1, 16.3_

- [ ] 29.6 Perform accessibility audit and fix any issues
  - _Requirements: 15.1, 15.2, 15.3, 15.4, 15.5_

- [ ] 29.7 Review and optimize bundle size with code splitting and tree shaking
  - _Requirements: 16.3_

- [ ] 29.8 Perform end-to-end testing of critical user journeys
  - _Requirements: 1.1, 4.1, 5.1, 7.1, 8.1_

## Implementation Notes

### Development Approach

- Build incrementally, testing each component before moving to the next
- Use TypeScript strictly - no `any` types
- Follow React best practices with functional components and hooks
- Implement responsive design from the start
- Add loading states and error handling for all async operations
- Write clean, self-documenting code with clear naming

### Testing Strategy

- Focus on core functionality and user interactions
- Test components with user-centric approach (React Testing Library)
- Mock API calls with MSW for consistent testing
- Optional tasks marked with * can be skipped for faster MVP delivery
- Prioritize integration tests over unit tests for better coverage

### Performance Considerations

- Lazy load route components to reduce initial bundle size
- Memoize expensive components and computations
- Implement virtualization for large lists
- Use React Query caching to minimize API calls
- Monitor bundle size and optimize as needed

### Accessibility Priority

- Ensure keyboard navigation works for all interactive elements
- Provide ARIA labels and semantic HTML
- Maintain sufficient color contrast
- Test with screen readers
- Implement focus management

### Code Organization

- Keep components small and focused (< 200 lines)
- Extract reusable logic into custom hooks
- Separate UI components from business logic
- Use absolute imports with @ alias
- Follow consistent file naming conventions
