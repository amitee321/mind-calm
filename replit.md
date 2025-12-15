# MindCheck - Stress & Anxiety Assessment

## Overview

MindCheck is a mental wellness web application that helps users understand their stress and anxiety levels through a scientifically-informed questionnaire. The app provides personalized insights, category breakdowns, and educational trivia about mental health topics. The design philosophy emphasizes a calm, supportive, non-judgmental user experience inspired by wellness apps like Headspace and Calm.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state, React useState/useEffect for local state
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style variant)
- **Build Tool**: Vite with hot module replacement
- **Theme Support**: Light/dark mode with system preference detection

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: RESTful JSON API under `/api` prefix
- **Development**: Vite middleware integration for HMR during development
- **Production**: Static file serving from built assets

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Validation**: Zod with drizzle-zod integration
- **Storage Pattern**: In-memory storage implementation with interface for database swap
- **Session Storage**: Assessment results stored in browser sessionStorage (privacy-focused)

### Key Design Decisions

1. **Privacy-First Approach**: Assessment responses are not persisted to the database by default. Results are calculated client-side and stored in sessionStorage, ensuring user privacy.

2. **Hybrid Rendering**: The app uses client-side rendering with server-side API endpoints. This provides fast initial loads while maintaining data processing on the server when needed.

3. **Component Library**: shadcn/ui components are used for consistent, accessible UI elements. Components are copied into the codebase (not imported from npm) allowing full customization.

4. **Scoring Algorithm**: Assessment scores are categorized across five dimensions (stress, anxiety, physical, social, work) with results calculated by averaging responses per category.

### Application Routes
- `/` - Landing page with hero section and feature overview
- `/questionnaire` - Multi-step assessment with progress tracking
- `/results` - Personalized results with category breakdowns and recommendations
- `/trivia` - Educational quiz about stress and mental health

## External Dependencies

### Database
- **PostgreSQL**: Primary database (configured via `DATABASE_URL` environment variable)
- **Drizzle Kit**: Database migrations and schema push (`db:push` script)

### UI Components (Radix Primitives)
- Full suite of accessible UI primitives including dialogs, dropdowns, tooltips, progress indicators, and form elements

### Frontend Libraries
- **@tanstack/react-query**: Server state management and caching
- **class-variance-authority**: Component variant management
- **date-fns**: Date formatting utilities
- **embla-carousel-react**: Carousel functionality
- **recharts**: Chart visualization (via shadcn chart component)

### Development Tools
- **Vite**: Build tool and dev server
- **esbuild**: Server bundling for production
- **TypeScript**: Type checking across client and server

### Replit-Specific Integrations
- **@replit/vite-plugin-runtime-error-modal**: Error overlay in development
- **@replit/vite-plugin-cartographer**: Development tooling
- **@replit/vite-plugin-dev-banner**: Development environment indicator