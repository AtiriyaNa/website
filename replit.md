# Portfolio Website - Project Documentation

## Overview

This is a type-first, single-page portfolio website built with modern web technologies. The application showcases professional services through a clean, anchored page design inspired by the Inter specimen site. The site emphasizes typography, smooth interactions, and responsive design to create an engaging user experience for potential clients seeking data analysis, presentation design, and web development services.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component patterns
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible UI components
- **Typography**: Inter variable font loaded via Google Fonts CDN with OpenType features
- **Animations**: GSAP with ScrollTrigger for smooth scroll-based animations and reduced motion support
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **API Design**: RESTful API with JSON responses
- **Development Setup**: Vite for fast development builds and hot module replacement
- **Production Build**: ESBuild for optimized server-side bundling

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon Database serverless PostgreSQL for scalable cloud hosting
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Development Storage**: In-memory storage implementation for local development

### Authentication and Authorization
- **Session Management**: Connect-pg-simple for PostgreSQL-based session storage
- **User Model**: Basic user schema with username/password fields
- **Security**: Express session middleware with secure cookie configuration

### Component System
- **Design System**: shadcn/ui components with Radix UI primitives
- **Theme**: CSS custom properties for consistent color scheme and spacing
- **Responsive Design**: Mobile-first approach with breakpoint-specific layouts
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support

### Performance Optimizations
- **Code Splitting**: Vite-based chunking for optimal bundle sizes
- **Image Optimization**: Lazy loading and responsive images using Unsplash API
- **Font Loading**: Preconnect and display=swap for optimal font rendering
- **Animation Performance**: GSAP hardware acceleration and reduced motion preferences

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form, TanStack Query
- **TypeScript**: Full TypeScript support across client and server
- **Wouter**: Lightweight routing solution

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **shadcn/ui**: Pre-built accessible component library
- **Radix UI**: Unstyled, accessible UI primitives
- **Lucide React**: Icon library for consistent iconography

### Database and ORM
- **Drizzle ORM**: Type-safe PostgreSQL ORM with schema validation
- **Neon Database**: Serverless PostgreSQL hosting
- **Connect-pg-simple**: PostgreSQL session store

### Development and Build Tools
- **Vite**: Fast development server and build tool
- **ESBuild**: Production bundling and optimization
- **PostCSS**: CSS processing with Autoprefixer

### Animation and Interaction
- **GSAP**: Professional animation library with ScrollTrigger plugin
- **Embla Carousel**: Touch-friendly carousel component

### Form and Validation
- **Zod**: TypeScript-first schema validation
- **Hookform/Resolvers**: Form validation integration

### Utilities
- **date-fns**: Date manipulation and formatting
- **clsx**: Conditional className utility
- **class-variance-authority**: Component variant management
- **nanoid**: Unique ID generation

### Development Experience
- **Replit Integration**: Custom Vite plugins for Replit environment
- **Error Handling**: Runtime error modal for development
- **Code Mapping**: Source map support for debugging