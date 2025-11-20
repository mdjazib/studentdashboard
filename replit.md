# Sentellect - Emotion-Aware Learning Platform

## Overview

Sentellect is an AI-powered educational platform designed for HSSC Mathematics students in Pakistan (Punjab Textbook Board curriculum). The platform personalizes learning experiences by incorporating emotional awareness and stress management into the educational journey. It features an emotion assessment questionnaire, adaptive learning content, progress tracking, and explainable AI recommendations.

The application is built as a full-stack web platform with a React frontend and Express backend, currently using in-memory storage with plans for PostgreSQL database integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Tooling:**
- React 18+ with TypeScript for type safety
- Vite as the build tool and development server
- Wouter for lightweight client-side routing (no React Router)
- TanStack Query (React Query) for server state management
- Tailwind CSS for styling with custom design system

**UI Component System:**
- Shadcn/ui components (New York style variant) with Radix UI primitives
- Custom theme system using CSS variables for consistent colors and spacing
- Component library includes: cards, buttons, forms, dialogs, sidebars, navigation, progress bars, badges, and more
- Design follows a flat, educational-focused aesthetic with subtle elevation effects

**Design System:**
- Color palette: Primary blue (#1c5ea8), accent orange (#f59e0b), neutral grays
- Typography: System fonts with specific hierarchy (H1-H3 headings, body, labels)
- Spacing: Tailwind units (2, 4, 8, 12, 16) for consistency
- Custom CSS properties for shadows, borders, and elevation effects
- Responsive design with mobile-first approach

**Application Structure:**
- Marketing pages: Home, About, Features (public access)
- Authentication: Login and Signup pages
- Questionnaire: Multi-step emotion assessment form
- Dashboard: Protected area with sidebar navigation
  - Overview with statistics and progress metrics
  - Chapters section (learning content)
  - Quizzes section (practice assessments)
  - Settings page (user preferences)

**State Management:**
- Mock data stored in client-side localStorage for authentication state
- All content (chapters, quizzes, user data) uses static mock data
- No real backend API calls currently implemented
- Auth state managed via `getAuthState()`, `setAuthState()`, `clearAuthState()` helpers

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript
- ESM modules (type: "module" in package.json)
- Development mode uses tsx for hot reloading
- Production builds with esbuild

**Storage Layer:**
- Interface-based storage system (`IStorage`) for abstraction
- Current implementation: `MemStorage` - in-memory Map-based storage
- Designed for easy migration to database-backed storage
- User CRUD operations: `getUser()`, `getUserByUsername()`, `createUser()`

**API Design:**
- RESTful endpoints prefixed with `/api`
- Express middleware for JSON parsing with raw body capture
- Request/response logging with duration tracking
- Error handling and status code management

**Development Server:**
- Vite middleware integration for HMR during development
- Static file serving for production builds
- Custom error overlay for runtime errors
- Replit-specific plugins for cartographer and dev banner

### Data Schema

**User Model:**
```typescript
{
  id: string (UUID)
  username: string
  fullName: string
  email: string
  avatarUrl?: string
}
```

**Chapter Model:**
```typescript
{
  id: string
  title: string
  description: string
  thumbnailUrl?: string
  duration: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  progress: number (0-100)
  isCompleted: boolean
}
```

**Quiz Model:**
```typescript
{
  id: string
  title: string
  description: string
  thumbnailUrl?: string
  questionCount: number
  duration: string
  difficulty: 'easy' | 'medium' | 'hard'
  score?: number (0-100)
  isCompleted: boolean
}
```

**Questionnaire Response Model:**
```typescript
{
  id: string
  userId: string
  age: number
  gender: string
  responses: Record<string, number>
  score?: number
  completedAt: string (ISO date)
}
```

### Build & Deployment

**Development:**
- `npm run dev` - Starts Express server with Vite middleware
- Hot module replacement for frontend changes
- TypeScript type checking with `tsc --noEmit`

**Production:**
- `npm run build` - Vite builds frontend to `dist/public`, esbuild bundles server to `dist/`
- `npm start` - Runs production server from compiled output
- Static assets served from `/dist/public`

**Configuration:**
- TypeScript path aliases: `@/*` → `client/src/*`, `@shared/*` → `shared/*`
- Vite aliases include `@assets` for attached assets
- Strict TypeScript settings with ESM module resolution

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem:** react, react-dom (UI framework)
- **Routing:** wouter (lightweight client-side routing)
- **State Management:** @tanstack/react-query (server state)
- **Build Tools:** vite, @vitejs/plugin-react, esbuild
- **Backend:** express (web server framework)

### UI Component Libraries
- **Radix UI Primitives:** Complete set of unstyled, accessible components (@radix-ui/react-*)
  - Includes: accordion, alert-dialog, avatar, checkbox, dialog, dropdown-menu, popover, progress, radio-group, select, sidebar, slider, switch, tabs, toast, tooltip, and more
- **Shadcn/ui:** Component system built on Radix UI with custom styling
- **Icons:** lucide-react (icon library)

### Styling & Design
- **Tailwind CSS:** Utility-first CSS framework
- **class-variance-authority:** Component variant management
- **clsx & tailwind-merge:** Utility class merging
- **postcss & autoprefixer:** CSS processing

### Form Handling
- **React Hook Form:** Form state management
- **@hookform/resolvers:** Form validation resolvers
- **Zod:** Schema validation (drizzle-zod for ORM integration)

### Database (Configured, Not Yet Active)
- **Drizzle ORM:** TypeScript ORM (drizzle-orm, drizzle-kit)
- **Database Driver:** @neondatabase/serverless (PostgreSQL on Neon)
- **Session Store:** connect-pg-simple (PostgreSQL session storage)
- **Migration:** drizzle.config.ts configured for migrations to `./migrations` directory
- Note: Database integration is prepared but not currently used - app runs on in-memory storage

### Utilities
- **date-fns:** Date manipulation and formatting
- **cmdk:** Command menu component
- **embla-carousel-react:** Carousel component
- **nanoid:** Unique ID generation

### Development Tools
- **TypeScript:** Type safety and developer experience
- **tsx:** TypeScript execution for development
- **@replit/vite-plugin-*:** Replit-specific development plugins
  - runtime-error-modal: Error overlay
  - cartographer: Code navigation
  - dev-banner: Development environment indicator

### Future Integrations
- PostgreSQL database (Neon serverless) - connection configured via `DATABASE_URL` environment variable
- Drizzle ORM migrations ready to run with `npm run db:push`
- Session management with PostgreSQL backing