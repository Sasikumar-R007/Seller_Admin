# Product Management Admin Dashboard

## Overview

This is a full-stack product management admin dashboard built with React and Express. The application provides a comprehensive interface for managing products, tracking orders, and viewing analytics. It features a modern design using shadcn/ui components with Tailwind CSS, and supports PostgreSQL database integration through Drizzle ORM. The system is designed for easy deployment and includes both development and production build configurations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **State Management**: TanStack Query for server state, React hooks for local state
- **Routing**: Wouter for lightweight client-side routing
- **Type Safety**: Full TypeScript integration with strict configuration

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **API Structure**: RESTful API with `/api` prefix routing
- **Development Server**: Vite integration for hot module replacement
- **Session Management**: Connect-pg-simple for PostgreSQL-backed sessions
- **Error Handling**: Centralized error handling with proper HTTP status codes

### Data Storage Solutions
- **Primary Database**: PostgreSQL with Neon serverless integration
- **Schema Management**: Drizzle migrations in `./migrations` directory
- **Local Development**: In-memory storage fallback for development
- **Session Storage**: Browser sessionStorage for client-side data persistence
- **Schema Definition**: Shared schema types between client and server

### Authentication and Authorization
- **User Model**: Username/password authentication with UUID primary keys
- **Password Storage**: Encrypted password storage (implementation pending)
- **Session Management**: Server-side session handling with PostgreSQL backing
- **Type Safety**: Zod validation schemas for user input validation

### External Dependencies
- **Database**: Neon PostgreSQL serverless database
- **UI Components**: Radix UI primitives for accessible component foundation
- **Development Tools**: ESBuild for production bundling, TSX for development execution
- **Styling**: Google Fonts (Inter) integration for typography
- **Icons**: Lucide React for consistent iconography
- **Date Handling**: date-fns for date manipulation and formatting