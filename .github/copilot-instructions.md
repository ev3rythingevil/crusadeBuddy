# CrusadeBuddy Development Guide

## Project Overview
CrusadeBuddy is a full-stack web application with:
- **Frontend**: React 18 application for selecting and managing options
- **Backend**: Express.js REST API for data persistence
- **Architecture**: Monorepo using npm workspaces

## Key Technologies
- React 18 with Axios for frontend
- Express.js with CORS for backend
- In-memory data storage (migrate to database for production)

## Running the Application
- Development: `npm run dev` (runs both frontend and backend)
- Backend only: `npm start --workspace=backend`
- Frontend only: `npm start --workspace=frontend`
- Build: `npm run build`

## API Reference
- `GET /api/data` - Retrieve all saved entries
- `POST /api/data` - Save new selection
- `DELETE /api/data/:id` - Delete an entry

## Current Data Model
Each saved entry contains:
- `id`: Timestamp-based unique identifier
- `selectedOptions`: Array of selected option objects
- `createdAt`: ISO timestamp

## File Structure
```
frontend/
  src/
    components/
      - DataSelector.js/.css (option selection UI)
      - DataList.js/.css (saved data display)
    - App.js (main app)
    - index.js (entry point)

backend/
  src/
    - index.js (Express server with all endpoints)
  - .env (environment configuration)
```

## Ports
- Frontend: 3000
- Backend: 5000

## Future Enhancements
1. Migrate in-memory storage to database
2. Add user authentication
3. Implement data validation
4. Add search/filter functionality
5. Create test suite
6. Deploy to cloud platform
