# CrusadeBuddy

A web application that allows users to select specific options and save their preferences for future use.

## Project Structure

```
CrusadeBuddy/
├── frontend/          # React application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── App.js         # Main app component
│   │   ├── index.js       # Entry point
│   │   └── index.css      # Global styles
│   ├── public/
│   │   └── index.html
│   └── package.json
├── backend/           # Express API server
│   ├── src/
│   │   └── index.js       # Express server
│   ├── .env
│   └── package.json
└── package.json       # Root workspace config
```

## Features

- **Data Selection**: Choose from multiple available options
- **Data Persistence**: Save selected options to the backend
- **Data Retrieval**: View all previously saved selections
- **Data Deletion**: Remove saved entries
- **Real-time Updates**: Instant feedback on UI interactions

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. Install dependencies for all workspaces:
   ```bash
   npm install
   ```

2. This will automatically install dependencies for both frontend and backend packages.

### Running the Application

#### Development Mode

Run both frontend and backend in parallel:
```bash
npm run dev
```

This will start:
- **Backend**: http://localhost:5000
- **Frontend**: http://localhost:3000

#### Running Separately

**Backend only:**
```bash
npm start --workspace=backend
```

**Frontend only:**
```bash
npm start --workspace=frontend
```

### Building

Build both frontend and backend:
```bash
npm run build
```

## API Endpoints

### GET /api/data
Retrieve all saved data entries.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1234567890,
      "selectedOptions": [...],
      "createdAt": "2024-01-21T12:00:00.000Z"
    }
  ]
}
```

### POST /api/data
Save new selected options.

**Request Body:**
```json
{
  "selectedOptions": [
    { "id": 1, "label": "Option A", "value": "option_a" }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1234567890,
    "selectedOptions": [...],
    "createdAt": "2024-01-21T12:00:00.000Z"
  }
}
```

### DELETE /api/data/:id
Delete a saved entry by ID.

**Response:**
```json
{
  "success": true,
  "data": { ... }
}
```

## Technologies Used

### Frontend
- React 18
- Axios (HTTP client)
- CSS3 (with gradients and flexbox)

### Backend
- Express.js (web framework)
- CORS (cross-origin resource sharing)
- Body Parser (request parsing)
- Dotenv (environment variables)
- Nodemon (development auto-reload)

## Development Notes

- Backend data is stored in memory (not persisted to database)
- For production use, replace in-memory storage with a database (MongoDB, PostgreSQL, etc.)
- CORS is enabled to allow frontend-backend communication on different ports
- Environment variables are managed via `.env` file in the backend directory

## Next Steps

To extend this application:

1. **Add Database**: Replace in-memory storage with MongoDB or PostgreSQL
2. **User Authentication**: Add login/registration functionality
3. **Advanced Filtering**: Add search and filter capabilities to data list
4. **Data Export**: Add ability to export saved selections as CSV/JSON
5. **Validation**: Implement input validation and error handling
6. **Testing**: Add unit and integration tests
7. **Deployment**: Deploy to cloud platforms (Heroku, Vercel, AWS, etc.)

## License

MIT
