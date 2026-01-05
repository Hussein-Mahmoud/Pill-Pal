# Medication Reminder App

## Overview

A mobile-first medication reminder application that helps users track their medication schedules and doses. The app allows users to add medications with customizable dosing intervals, receive notifications when doses are due, mark doses as taken or skipped, and view their medication history. The frontend operates primarily offline using local storage via Zustand, while the backend provides a REST API for potential server-side persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight alternative to React Router)
- **State Management**: Zustand with persistence middleware for offline-first local storage
- **Data Fetching**: TanStack React Query (available but not primary - app uses local storage)
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Internationalization**: i18next with browser language detection (English/Arabic support)
- **Build Tool**: Vite

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: REST endpoints defined in shared routes file with Zod validation
- **Database ORM**: Drizzle ORM with PostgreSQL dialect

### Data Storage
- **Primary (Frontend)**: Browser localStorage via Zustand persist middleware
- **Secondary (Backend)**: PostgreSQL database via Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains both database tables and Zod schemas

### Key Design Decisions

**Offline-First Architecture**
- The app is designed to work primarily offline using Zustand's persist middleware
- Local storage handles all medication and dose data on the frontend
- Backend API exists for potential sync functionality but is not the primary data source

**Shared Type Definitions**
- Database schemas and TypeScript types are defined in `shared/schema.ts`
- API route definitions with Zod validation in `shared/routes.ts`
- Ensures type safety between frontend and backend

**Notification System**
- Uses browser Notification API for medication reminders
- Schedules notifications based on pending doses within 24-hour window
- Respects per-medication notification preferences

### Project Structure
```
client/           # React frontend
  src/
    components/   # UI components including shadcn/ui
    pages/        # Route pages (Home, History, Settings)
    hooks/        # Custom hooks (use-store, use-notifications)
    lib/          # Utilities and i18n configuration
server/           # Express backend
  index.ts        # Server entry point
  routes.ts       # API route handlers
  storage.ts      # Database operations
  db.ts           # Database connection
shared/           # Shared code between client/server
  schema.ts       # Drizzle schema and Zod types
  routes.ts       # API route definitions
```

## External Dependencies

### Database
- **PostgreSQL**: Primary database (requires DATABASE_URL environment variable)
- **Drizzle ORM**: Database toolkit for TypeScript
- **Drizzle Kit**: Migration and schema management (`npm run db:push`)

### Key Frontend Libraries
- **Zustand**: Client-side state management with localStorage persistence
- **date-fns**: Date manipulation and formatting
- **i18next**: Internationalization framework
- **Radix UI**: Accessible component primitives (via shadcn/ui)
- **Lucide React**: Icon library

### Build and Development
- **Vite**: Frontend build tool with HMR
- **esbuild**: Server-side bundling for production
- **tsx**: TypeScript execution for development