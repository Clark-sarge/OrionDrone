# Overview

This is a professional drone photography business website for "Orion Aerial Solutions", specializing in aerial photography services for real estate and construction industries. The project is built as a modern full-stack web application using React, TypeScript, and Express.js with a focus on professional presentation and user experience.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript and Vite for fast development and building
- **UI Library**: Shadcn/ui components with Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom design system following professional blue color palette (Deep Professional Blue: 220 85% 25%, Sky Blue: 200 80% 60%)
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and API interactions
- **Typography**: Inter and Poppins fonts from Google Fonts for professional appearance

## Backend Architecture
- **Server**: Express.js with TypeScript for API endpoints
- **Development**: Hot module replacement with Vite integration for seamless development experience
- **Error Handling**: Robust error handling with best-effort email delivery (DB persistence never fails silently)
- **Logging**: Custom request logging for API endpoints with duration tracking
- **Email Service**: Resend integration for quote request notifications with graceful fallback handling
- **API Endpoints**: 
  - POST /api/quotes - Save quote requests to database and send email notifications

## Database Layer
- **ORM**: Drizzle ORM for type-safe database operations with Neon HTTP adapter
- **Schema**: PostgreSQL with users and quote_requests tables
- **Storage**: Dual implementation (MemStorage for development, DbStorage for production)
- **Migrations**: Drizzle Kit for database schema management (npm run db:push)
- **Connection**: Configured for PostgreSQL via DATABASE_URL environment variable
- **Quote Requests**: Full CRUD operations with automatic timestamps and UUID primary keys

## Component Structure
- **Layout**: Responsive design with Navigation, Hero, Services, Portfolio, About, Contact, and Footer sections
- **Design System**: Consistent spacing using Tailwind's 4, 8, 12, and 16 unit system
- **Responsive**: Mobile-first approach with breakpoint-specific optimizations
- **Accessibility**: Built on Radix UI primitives ensuring WCAG compliance

## Build and Development
- **Build Tool**: Vite for fast builds and hot reloading
- **TypeScript**: Strict configuration with path mapping for clean imports
- **Asset Handling**: Support for images and static assets with proper optimization
- **Environment**: Different configurations for development and production deployments

# External Dependencies

## UI and Styling
- **Shadcn/ui**: Complete UI component library with Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom color palette
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Type-safe component variants
- **Embla Carousel**: Touch-friendly carousel components

## Development Tools
- **Vite**: Build tool with React plugin and runtime error overlay
- **TypeScript**: Type safety across frontend and backend
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer

## Backend Dependencies
- **Express.js**: Web application framework
- **Drizzle ORM**: Type-safe database operations
- **Zod**: Schema validation for forms and API
- **Connect-pg-simple**: PostgreSQL session store
- **Date-fns**: Date manipulation utilities

## Database
- **PostgreSQL**: Primary database (configured via DATABASE_URL)
- **Neon Database**: Serverless PostgreSQL provider integration

## State Management
- **TanStack Query**: Server state management with caching
- **React Hook Form**: Form state management with validation
- **Hookform Resolvers**: Zod integration for form validation

## Fonts and Assets
- **Google Fonts**: Inter and Poppins font families
- **Stock Images**: Professional aerial photography samples
- **Generated Images**: AI-generated professional headshots and drone operation photos
- **Logo**: Custom Orion logo with drone and Omega symbol (OrionA_logo_1766454007989.jpg)

# SEO Configuration

## Meta Tags (in client/index.html)
- **Title**: "Orion Aerial Solutions | Professional Drone Photography for Real Estate & Construction"
- **Description**: Licensed UAS drone pilot providing aerial photography and video services
- **Keywords**: drone, drone photography, real estate, construction, UAS, aerial photography, media, video, pilot
- **Canonical URL**: https://orionaerialmedia.com/

## Open Graph & Social
- Complete Open Graph tags for Facebook sharing
- Twitter Card metadata for Twitter/X sharing
- Professional image references for social previews

## Structured Data (JSON-LD)
- **LocalBusiness** schema with service area, contact info, and service types
- **ProfessionalService** schema with offer catalog for drone photography services
- Service types: Real Estate Aerial Photography, Construction Documentation, Commercial Media

## SEO Files
- **robots.txt**: Located at client/public/robots.txt - allows all crawlers
- **sitemap.xml**: Located at client/public/sitemap.xml - includes all major sections

## Semantic HTML
- All sections use proper ARIA labels and semantic tags
- Images include descriptive alt text with target keywords
- Headers use proper hierarchy (h1, h2, h3)
- Lazy loading on non-critical images