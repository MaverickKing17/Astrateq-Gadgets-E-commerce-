# Astrateq - AI-Powered Automotive Intelligence Platform

## Overview

Astrateq is a modern e-commerce platform specializing in AI-powered automotive products. The platform showcases professional-grade vehicle intelligence systems including driver coaching, predictive maintenance, and emergency response technology. Built with an Apple-inspired minimalist design philosophy, the application emphasizes clean aesthetics, premium presentation, and sophisticated user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite for development and building
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and caching
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom Apple-inspired design system

### Design System
- **Design Philosophy**: Apple-inspired minimalism with clean sections, alternating white/black backgrounds
- **Color Palette**: Pure white, carbon black, space gray, and electric blue accents
- **Typography**: SF Pro Display/Text fonts with system fallbacks
- **Layout**: Tailwind spacing units (4, 8, 16, 32) with generous whitespace
- **Components**: Minimal borders, subtle shadows, clean product presentation

### Backend Architecture
- **Runtime**: Node.js with Express.js web framework
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon serverless PostgreSQL
- **Session Management**: Connect-pg-simple for PostgreSQL session storage
- **API Structure**: RESTful API with `/api` prefix routing

### Data Models
- **Users**: Authentication and user management with username/password
- **Products**: AI automotive products with pricing, features, categories, and inventory
- **Cart Items**: Shopping cart functionality with session-based storage

### Authentication & Authorization
- **Strategy**: Session-based authentication with PostgreSQL session store
- **Security**: Password-based authentication with secure session management
- **Session Storage**: Database-backed sessions using connect-pg-simple

### Development Workflow
- **Build System**: Vite for frontend bundling and hot module replacement
- **Development Server**: Concurrent Express server with Vite middleware integration
- **Database Migrations**: Drizzle Kit for schema management and migrations
- **Type Safety**: Full TypeScript integration across frontend, backend, and shared schemas

## External Dependencies

### Database & Storage
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database operations and schema management
- **Connect-pg-simple**: PostgreSQL session store for Express sessions

### UI & Styling
- **Radix UI**: Headless component primitives for accessibility and behavior
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Component variant management

### Development Tools
- **Vite**: Frontend build tool with React plugin and development server
- **TanStack Query**: Server state management and data fetching
- **Wouter**: Lightweight React router for client-side navigation
- **PostCSS**: CSS processing with Tailwind and autoprefixer plugins

### Asset Management
- **Static Assets**: Product images and hero backgrounds served from attached_assets directory
- **Font Loading**: Google Fonts integration for Orbitron, Inter, and JetBrains Mono

### Quality & Developer Experience
- **TypeScript**: Full type safety across the entire application stack
- **ESBuild**: Fast JavaScript bundling for production builds
- **Replit Integration**: Development environment optimization and error overlay