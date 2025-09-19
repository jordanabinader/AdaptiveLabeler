# Interactive Labeling Tool

## Overview

This is a React-based web application that demonstrates the efficiency gains of "inference-time adaptation" over standard auto-labeling models. The application provides a visual comparison interface showing how an adaptive AI model can learn from a single correction and immediately apply that learning to new data, while a standard model continues to make the same mistakes.

The core demonstration involves object classification (specifically electric scooters vs motorcycles) where users can correct misclassifications and see the adaptive model learn instantly, while the standard model remains static. The application concludes with a business impact dashboard showing key metrics like reduced feedback loops, improved efficiency, and cost savings.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, modern UI components
- **State Management**: React hooks (useState) for local component state management
- **Animations**: Framer Motion for smooth transitions and visual feedback during the demo flow
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Server Framework**: Express.js with TypeScript for API endpoints
- **Development Setup**: Custom Vite integration for seamless full-stack development
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage) for user data
- **Route Structure**: Modular route registration system with `/api` prefix for all backend endpoints

### Data Storage Solutions
- **Database ORM**: Drizzle ORM configured for PostgreSQL with type-safe schema definitions
- **Database Provider**: Neon Database (serverless PostgreSQL) for production data storage
- **Schema Management**: Centralized schema definitions in `/shared/schema.ts` for type consistency
- **Migrations**: Drizzle Kit for database schema migrations and management

### Component Architecture
- **UI Components**: Comprehensive shadcn/ui component library including forms, dialogs, buttons, and layout components
- **Demo Components**: Specialized components for the labeling demonstration (DemoPanel, ImageQueue, BusinessImpact)
- **Responsive Design**: Mobile-first approach with responsive breakpoints and mobile-specific optimizations
- **Type Definitions**: Shared TypeScript interfaces for demo state management and data structures

### Development and Build Process
- **Development**: Hot module replacement with Vite for rapid iteration
- **TypeScript**: Strict type checking across client, server, and shared code
- **Code Organization**: Monorepo structure with client/, server/, and shared/ directories
- **Path Aliases**: Configured aliases for clean imports (@/, @shared/, @assets/)

## External Dependencies

### UI and Styling
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives for building the component library
- **Tailwind CSS**: Utility-first CSS framework for rapid styling and consistent design system
- **Class Variance Authority**: Type-safe variant API for component styling patterns
- **Lucide React**: Modern icon library providing consistent iconography throughout the interface

### Animation and Interaction
- **Framer Motion**: Production-ready motion library for complex animations during demo transitions
- **Embla Carousel**: Lightweight carousel library for image queue interactions

### Data Management
- **TanStack Query**: Powerful data synchronization for server state management and caching
- **React Hook Form**: Performant forms library with minimal re-renders and built-in validation
- **Zod**: TypeScript-first schema validation for API contracts and form validation

### Development Tools
- **Replit Integration**: Custom Vite plugins for Replit-specific development features including error overlays and dev banners
- **ESBuild**: Fast JavaScript bundler for production server builds
- **PostCSS**: CSS processing pipeline with Tailwind CSS integration

### Database and ORM
- **Drizzle ORM**: Modern TypeScript ORM with excellent type inference and PostgreSQL support
- **Neon Database**: Serverless PostgreSQL platform providing scalable database infrastructure
- **Database Session Management**: PostgreSQL-backed session storage using connect-pg-simple

### Utility Libraries
- **Date-fns**: Comprehensive date utility library for time-based operations
- **clsx/tailwind-merge**: Utility functions for conditional CSS class management
- **nanoid**: URL-safe unique string ID generator for client-side identifier creation