# Inhara Yoga Studio

## Overview

Inhara Yoga Studio is a wellness business website for a yoga studio offering both in-person and online classes. The application serves as a marketing and booking platform featuring class reservations, online video content access, and studio information. The design follows a serene, experience-driven approach inspired by wellness leaders like Airbnb, Calm/Headspace, and Mindbody.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with custom warm beige color palette for wellness aesthetic
- **Component Library**: shadcn/ui (Radix UI primitives with custom styling)
- **Build Tool**: Vite with React plugin

The frontend follows a component-based architecture with:
- Page components in `client/src/pages/`
- Reusable UI components in `client/src/components/ui/` (shadcn/ui)
- Feature components in `client/src/components/`
- Custom hooks in `client/src/hooks/`
- Theme support via React Context (ThemeProvider)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful endpoints under `/api` prefix
- **Development**: Vite dev server middleware integration
- **Production**: Static file serving from built assets

The server structure:
- `server/index.ts` - Express app setup and middleware
- `server/routes.ts` - API route registration
- `server/storage.ts` - Data access layer interface
- `server/vite.ts` - Development server with HMR
- `server/static.ts` - Production static file serving

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts` using Drizzle table definitions
- **Validation**: Zod schemas generated via drizzle-zod
- **Current Implementation**: In-memory storage (MemStorage class) as fallback
- **Database Ready**: PostgreSQL configuration in `drizzle.config.ts`

### Design System
- Custom color palette using HSL CSS variables for light/dark modes
- Typography: Inter (body), Playfair Display (headings), serif fonts for elegance
- Spacing system based on Tailwind units (4, 8, 12, 16, 24)
- Component styling follows shadcn/ui patterns with custom variants

## External Dependencies

### Third-Party UI Libraries
- **Radix UI**: Full suite of accessible primitives (dialog, dropdown, popover, etc.)
- **Embla Carousel**: Image/content carousels
- **Lucide React**: Icon library
- **React Icons**: Additional icon sets (Apple, Google Play icons)
- **class-variance-authority**: Component variant management
- **cmdk**: Command palette component

### Data & Forms
- **TanStack React Query**: Async state management
- **React Hook Form**: Form handling with @hookform/resolvers
- **Zod**: Schema validation
- **date-fns**: Date manipulation

### Backend Services
- **connect-pg-simple**: PostgreSQL session store (when sessions are needed)
- **express-session**: Session management capability
- **Drizzle Kit**: Database migrations and schema management

### External Services Integration Points
- **Safe Gym Studio App**: Referenced for class booking (iOS/Android app stores)
- **Patreon**: Membership/support platform
- **Instagram**: Social media presence
- **Google Fonts**: Typography (loaded via CDN in index.html)

### Build & Development
- **Vite**: Frontend bundling with HMR
- **esbuild**: Server-side bundling for production
- **TypeScript**: Full type checking across client/server/shared code
- **Replit plugins**: Development banner, error overlay, cartographer