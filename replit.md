# Kelvro - Premium Water Bottle E-commerce

## Overview

Kelvro is a premium e-commerce landing page for luxury titanium water bottles. The application showcases high-end hydration products with a dark, minimalist design aesthetic. It features a product catalog, individual product detail pages, contact form for customer inquiries, and an about page telling the brand story.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom dark theme (gunmetal/metallic palette)
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Animations**: Framer Motion for scroll reveals and transitions
- **State Management**: TanStack React Query for server state management
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **API Pattern**: REST API with typed route definitions in `shared/routes.ts`
- **Development**: Vite dev server with HMR proxied through Express

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts` with Zod validation via drizzle-zod
- **Database**: PostgreSQL (connection via DATABASE_URL environment variable)
- **Migrations**: Drizzle Kit with `db:push` command

### Project Structure
```
├── client/           # React frontend
│   └── src/
│       ├── components/  # UI components including shadcn/ui
│       ├── hooks/       # Custom React hooks for data fetching
│       ├── pages/       # Route page components
│       └── lib/         # Utilities and query client
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route handlers
│   ├── storage.ts    # Database access layer
│   └── db.ts         # Database connection
└── shared/           # Shared types and schemas
    ├── schema.ts     # Drizzle schema definitions
    └── routes.ts     # API route type definitions
```

### Build System
- **Development**: `tsx` for running TypeScript directly
- **Frontend Build**: Vite outputs to `dist/public`
- **Backend Build**: esbuild bundles server to `dist/index.cjs`
- **Path Aliases**: `@/` maps to client/src, `@shared/` maps to shared/

## External Dependencies

### Database
- **PostgreSQL**: Primary database, configured via `DATABASE_URL` environment variable
- **connect-pg-simple**: Session storage (available but not currently used)

### UI Framework
- **Radix UI**: Complete primitive component library for accessible UI
- **shadcn/ui**: Pre-built component system using Radix + Tailwind
- **Lucide React**: Icon library

### Development Tools
- **Vite**: Frontend build tool and dev server
- **Drizzle Kit**: Database migration tooling
- **@replit/vite-plugin-***: Replit-specific development enhancements

### Fonts
- **Inter**: Primary sans-serif font
- **Syncopate**: Display font for headings (futuristic/tech aesthetic)
- Loaded via Google Fonts CDN