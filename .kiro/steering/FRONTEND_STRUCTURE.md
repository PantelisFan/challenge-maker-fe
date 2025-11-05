# Project Structure & Conventions - Challenge Maker Frontend

## Directory Organization

```
src/
├── main.tsx                    # Application entry point
├── App.tsx                     # Root component with routing
├── vite-env.d.ts              # Vite type definitions
├── assets/                     # Static assets
│   ├── images/
│   ├── icons/
│   └── fonts/
├── components/                 # Reusable UI components
│   ├── common/                # Generic components
│   │   ├── button/
│   │   ├── card/
│   │   ├── modal/
│   │   └── input/
│   ├── layout/                # Layout components
│   │   ├── header/
│   │   ├── footer/
│   │   ├── sidebar/
│   │   └── page-layout/
│   └── features/              # Feature-specific components
│       ├── tournament/
│       ├── match/
│       ├── team/
│       └── user/
├── pages/                     # Page components (routes)
│   ├── home/
│   ├── auth/
│   │   ├── login-page.tsx
│   │   └── register-page.tsx
│   ├── tournament/
│   │   ├── tournament-list-page.tsx
│   │   ├── tournament-detail-page.tsx
│   │   └── tournament-create-page.tsx
│   ├── team/
│   ├── profile/
│   └── admin/
├── hooks/                     # Custom React hooks
│   ├── use-auth.ts
│   ├── use-tournament.ts
│   ├── use-team.ts
│   └── use-toast.ts
├── contexts/                  # React Context providers
│   ├── auth-context.tsx
│   ├── theme-context.tsx
│   └── notification-context.tsx
├── services/                  # API services
│   ├── api/
│   │   ├── client.ts         # Axios instance
│   │   ├── auth.api.ts
│   │   ├── tournament.api.ts
│   │   ├── team.api.ts
│   │   └── user.api.ts
│   └── storage/
│       └── local-storage.ts
├── types/                     # TypeScript type definitions
│   ├── tournament.types.ts
│   ├── match.types.ts
│   ├── team.types.ts
│   ├── user.types.ts
│   └── api.types.ts
├── utils/                     # Utility functions
│   ├── format-date.ts
│   ├── validation.ts
│   └── constants.ts
├── styles/                    # Global styles
│   ├── theme.ts              # MUI theme configuration
│   ├── global.css
│   └── variables.css
└── routes/                    # Route configuration
    ├── index.tsx
    ├── protected-route.tsx
    └── route-paths.ts
```

## Feature Module Structure Pattern

Each feature module follows this structure:

```
features/tournament/
├── components/
│   ├── tournament-card.tsx
│   ├── tournament-form.tsx
│   ├── tournament-bracket.tsx
│   └── tournament-stats.tsx
├── hooks/
│   ├── use-tournament-list.ts
│   ├── use-tournament-detail.ts
│   └── use-tournament-mutations.ts
├── types/
│   └── tournament.types.ts
├── utils/
│   └── tournament-helpers.ts
└── index.ts                   # Barrel export
```

## Architectural Patterns

### Component Hierarchy

1. **Pages**: Route-level components that compose features
   - Handle routing and layout
   - Fetch data using hooks
   - Pass data to feature components
   - Minimal business logic

2. **Feature Components**: Domain-specific components
   - Tournament cards, forms, brackets
   - Team management interfaces
   - Match reporting components
   - Contain feature-specific logic

3. **Common Components**: Reusable UI components
   - Buttons, inputs, cards, modals
   - Layout components
   - No business logic
   - Highly reusable

### Data Flow

```
API → React Query → Custom Hook → Page Component → Feature Component → UI Component
```

### State Management Layers

1. **Server State** (React Query)
   - API data
   - Caching and synchronization
   - Background refetching

2. **Global State** (Context API)
   - Authentication
   - User preferences
   - Theme settings

3. **Local State** (useState)
   - Component UI state
   - Form inputs
   - Temporary data

## Key Conventions

### Component Files

```typescript
// tournament-card.tsx
import { Card, Typography } from '@mui/material';
import type { Tournament } from '@/types/tournament.types';

interface TournamentCardProps {
  tournament: Tournament;
  onClick?: (tournament: Tournament) => void;
}

export function TournamentCard({ tournament, onClick }: TournamentCardProps) {
  return (
    <Card onClick={() => onClick?.(tournament)}>
      <Typography variant="h6">{tournament.name}</Typography>
    </Card>
  );
}
```

### Custom Hooks

```typescript
// use-tournament.ts
import { useQuery } from '@tanstack/react-query';
import { tournamentApi } from '@/services/api/tournament.api';

export function useTournament(id: string) {
  return useQuery({
    queryKey: ['tournament', id],
    queryFn: () => tournamentApi.getById(id),
    enabled: !!id,
  });
}
```

### API Services

```typescript
// tournament.api.ts
import { apiClient } from './client';
import type { Tournament, CreateTournamentDto } from '@/types/tournament.types';

export const tournamentApi = {
  getAll: () => apiClient.get<Tournament[]>('/tournament'),
  
  getById: (id: string) => apiClient.get<Tournament>(`/tournament/${id}`),
  
  create: (data: CreateTournamentDto) => 
    apiClient.post<Tournament>('/tournament', data),
  
  update: (id: string, data: Partial<CreateTournamentDto>) =>
    apiClient.patch<Tournament>(`/tournament/${id}`, data),
  
  delete: (id: string) => apiClient.delete(`/tournament/${id}`),
};
```

### Route Configuration

```typescript
// routes/index.tsx
import { Routes, Route } from 'react-router-dom';
import { ProtectedRoute } from './protected-route';
import { ROUTES } from './route-paths';

// Lazy load pages
const HomePage = lazy(() => import('@/pages/home/home-page'));
const TournamentListPage = lazy(() => import('@/pages/tournament/tournament-list-page'));

export function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<HomePage />} />
      <Route path={ROUTES.LOGIN} element={<LoginPage />} />
      
      <Route element={<ProtectedRoute />}>
        <Route path={ROUTES.TOURNAMENTS} element={<TournamentListPage />} />
        <Route path={ROUTES.TOURNAMENT_DETAIL} element={<TournamentDetailPage />} />
      </Route>
    </Routes>
  );
}
```

## Naming Conventions

### Files and Folders
- **Components**: `tournament-card.tsx`, `user-profile.tsx`
- **Hooks**: `use-tournament.ts`, `use-auth.ts`
- **Types**: `tournament.types.ts`, `api.types.ts`
- **Utils**: `format-date.ts`, `validation.ts`
- **Pages**: `tournament-list-page.tsx`, `home-page.tsx`

### Components
- **PascalCase**: `TournamentCard`, `UserProfile`
- **Descriptive names**: Clearly indicate purpose
- **Suffix with type**: `LoginPage`, `TournamentForm`

### Functions and Variables
- **camelCase**: `handleSubmit`, `isLoading`, `userData`
- **Event handlers**: `handleClick`, `handleChange`, `handleSubmit`
- **Boolean variables**: `isLoading`, `hasError`, `canEdit`

### Types and Interfaces
- **PascalCase**: `Tournament`, `User`, `ApiResponse`
- **Props suffix**: `TournamentCardProps`, `UserFormProps`
- **Dto suffix**: `CreateTournamentDto`, `UpdateUserDto`

## Import Organization

```typescript
// 1. External dependencies
import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Box, Card, Typography } from '@mui/material';

// 2. Internal absolute imports (using @/ alias)
import { useTournament } from '@/hooks/use-tournament';
import { TournamentCard } from '@/components/features/tournament/tournament-card';
import { formatDate } from '@/utils/format-date';

// 3. Type imports (separate)
import type { Tournament } from '@/types/tournament.types';

// 4. Relative imports (if needed)
import { TournamentStats } from './tournament-stats';
```

## Code Organization Best Practices

### Separation of Concerns
- **UI Components**: Focus on presentation
- **Hooks**: Handle data fetching and business logic
- **Services**: API communication
- **Utils**: Pure functions for data transformation

### Component Composition
```typescript
// Good: Compose smaller components
function TournamentPage() {
  return (
    <PageLayout>
      <TournamentHeader />
      <TournamentBracket />
      <TournamentStats />
    </PageLayout>
  );
}

// Avoid: Monolithic components
function TournamentPage() {
  // 500 lines of JSX...
}
```

### Custom Hooks for Logic Reuse
```typescript
// Extract reusable logic into hooks
function useTournamentActions(tournamentId: string) {
  const queryClient = useQueryClient();
  
  const startTournament = useMutation({
    mutationFn: () => tournamentApi.start(tournamentId),
    onSuccess: () => {
      queryClient.invalidateQueries(['tournament', tournamentId]);
    },
  });
  
  const endTournament = useMutation({
    mutationFn: () => tournamentApi.end(tournamentId),
    onSuccess: () => {
      queryClient.invalidateQueries(['tournament', tournamentId]);
    },
  });
  
  return { startTournament, endTournament };
}
```

## Testing Structure

```
src/
├── components/
│   └── tournament-card/
│       ├── tournament-card.tsx
│       └── tournament-card.test.tsx
├── hooks/
│   ├── use-tournament.ts
│   └── use-tournament.test.ts
└── utils/
    ├── format-date.ts
    └── format-date.test.ts
```

## Environment Variables

```typescript
// vite-env.d.ts
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_GOOGLE_CLIENT_ID: string;
  readonly VITE_FACEBOOK_APP_ID: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

## Path Aliases

```json
// tsconfig.json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@/components/*": ["src/components/*"],
      "@/hooks/*": ["src/hooks/*"],
      "@/types/*": ["src/types/*"],
      "@/utils/*": ["src/utils/*"]
    }
  }
}
```

## Barrel Exports

```typescript
// components/features/tournament/index.ts
export { TournamentCard } from './tournament-card';
export { TournamentForm } from './tournament-form';
export { TournamentBracket } from './tournament-bracket';
export { TournamentStats } from './tournament-stats';

// Usage
import { TournamentCard, TournamentForm } from '@/components/features/tournament';
```

## Error Handling Structure

```typescript
// components/common/error-boundary.tsx
export class ErrorBoundary extends Component<Props, State> {
  // Error boundary implementation
}

// hooks/use-error-handler.ts
export function useErrorHandler() {
  // Centralized error handling
}

// utils/api-error.ts
export class ApiError extends Error {
  // Custom error class
}
```

## Performance Optimization Structure

```typescript
// Lazy load heavy components
const TournamentBracket = lazy(() => import('./tournament-bracket'));

// Memoize expensive components
export const TournamentCard = memo(TournamentCard);

// Code split by route
const TournamentPage = lazy(() => import('@/pages/tournament/tournament-page'));
```
