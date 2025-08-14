# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

MPHNTR is a full-stack admin dashboard application featuring a FastAPI backend with GraphQL API and a Quasar (Vue.js 3) frontend. This is a comprehensive admin template with components for analytics, e-commerce, user management, invoicing, academy/learning systems, and more.

## Architecture

### Backend Structure
- **FastAPI application** with GraphQL endpoint at `/graphql`
- **Strawberry GraphQL** for schema definition and resolvers
- **Motor** for async MongoDB operations
- **Main entry point**: `backend/main.py`
- **Minimal structure**: Currently contains only basic GraphQL setup with empty `app/`, `services/`, and `tasks/` directories

### Frontend Structure
- **Quasar v2** framework with Vue 3 Composition API
- **Component organization**:
  - `src/components/` - Feature-organized components (Academy/, Analytics/, CRM/, Ecommerce/, etc.)
  - `src/pages/` - Route components matching extensive route definitions
  - `src/layouts/MainLayout.vue` - Primary application layout
- **State management**: Pinia stores in `src/stores/`
- **Internationalization**: Multi-language support (en-US, es, fr, ko, ru) in `src/i18n/`
- **Boot files**: `axios.js`, `i18n.js`, `libs.js` for initialization

### Key Features
- Comprehensive dashboard with 80+ routes including analytics, CRM, e-commerce, invoicing, user management
- Authentication pages (login, register, forgot password, two-factor)
- Multiple chart libraries: ApexCharts, Chart.js, ECharts
- Map integrations: Mapbox, Leaflet
- Mobile support via Capacitor (iOS configured)
- Form components with validation
- File upload and media player components

## Development Commands

### Docker Development (Recommended)
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Frontend Development
```bash
cd frontend

# Install dependencies
yarn install

# Development server (port 9000)
yarn dev
# or
quasar dev

# Build for production
quasar build

# Capacitor iOS development
npx cap run ios
```

### Backend Development
```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Run development server (port 8000)
python main.py
# or
uvicorn main:app --reload
```

## Service URLs
- Frontend: http://localhost:9000
- Backend API: http://localhost:8000
- GraphQL Playground: http://localhost:8000/graphql
- MongoDB: localhost:27017

## Component Architecture Patterns

### Frontend Component Organization
Components are organized by feature domain:
- **Academy/**: Learning management system components
- **Analytics/**: Dashboard metrics and charts
- **CRM/**: Customer relationship management
- **Ecommerce/**: Online store functionality
- **Invoice/**: Billing and invoice management
- **User/**: User profile and account management
- **Dialog/**: Modal and dialog components

### Route Structure
The application uses Vue Router with extensive route definitions in `src/router/routes.js`. Routes follow a flat structure under the main layout, with authentication and error pages as separate routes outside the main layout.

### GraphQL Integration
Backend uses Strawberry GraphQL with a basic Query type. The schema is mounted at `/graphql` endpoint with GraphQL Playground available for development.

## Database Configuration

MongoDB connection requires environment variables:
```env
MONGO_INITDB_ROOT_USERNAME=admin
MONGO_INITDB_ROOT_PASSWORD=password
MONGO_INITDB_DATABASE=mphntr
MONGO_PORT=27017
```

## Mobile Development

The project includes Capacitor configuration for mobile app development:
- iOS project configured in `frontend/ios/`
- Run `npx cap run ios` for iOS development
- Use `frontend/src-capacitor/` for Capacitor-specific configurations

## Build Process

### Frontend Build
Uses Quasar CLI with Vite bundler. Configuration in `quasar.config.js` includes:
- Vue 3 with Composition API
- Multiple platform support (SPA, PWA, Capacitor, Electron)
- Internationalization plugin
- PostCSS configuration

### Backend Build
Simple Python application with uvicorn ASGI server. No complex build process required.

## Testing

Currently no test framework is configured. The frontend package.json shows a placeholder test script that exits with code 0.

## Important Notes

- This appears to be a premium admin template (Quasar Admin Platinum) with extensive UI components
- Backend is minimal and would need significant development for production use
- Frontend has comprehensive routing and components but may need backend integration
- No authentication system is implemented in the backend despite frontend auth pages
- Project uses modern JavaScript (ES2022) and requires Node.js 18+