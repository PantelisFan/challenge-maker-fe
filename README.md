# Challenge Maker Frontend

Tournament management platform frontend built with React, TypeScript, and Material-UI.

## Features

- User authentication and authorization
- Tournament creation and management
- Bracket visualization
- Team management
- Match result reporting
- Responsive design for mobile, tablet, and desktop

## Tech Stack

- **React 18+** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Material-UI (MUI)** - Component library
- **React Router** - Client-side routing
- **React Query** - Server state management
- **React Hook Form** - Form handling
- **Yup** - Form validation
- **Axios** - HTTP client

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Copy environment variables:

```bash
cp .env.example .env.development
```

4. Update environment variables in `.env.development` with your values

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Run TypeScript type checking

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── common/         # Generic components
│   ├── layout/         # Layout components
│   └── features/       # Feature-specific components
├── pages/              # Page components (routes)
├── hooks/              # Custom React hooks
├── contexts/           # React Context providers
├── services/           # API services
│   ├── api/           # API client and endpoints
│   └── storage/       # Local storage utilities
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
├── styles/             # Global styles and theme
└── routes/             # Route configuration
```

## Environment Variables

- `VITE_API_URL` - Backend API base URL
- `VITE_GOOGLE_CLIENT_ID` - Google OAuth client ID
- `VITE_FACEBOOK_APP_ID` - Facebook OAuth app ID
- `VITE_WS_URL` - WebSocket server URL

## Code Style

This project uses ESLint and Prettier for code quality and formatting:

- Single quotes
- 2 space indentation
- Semicolons required
- Trailing commas (ES5)
- 100 character line width

## Contributing

1. Follow the established code style
2. Write meaningful commit messages
3. Add tests for new features
4. Update documentation as needed

## License

MIT
