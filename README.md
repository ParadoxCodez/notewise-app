# NoteWise - Dark Theme Notes App

A modern, full-stack notes application with a beautiful dark theme and blue color scheme.

## Features

- 📝 Create, edit, and delete notes
- 🎨 Beautiful dark theme UI
- 🔍 Search functionality
- 🏷️ Category organization
- ⭐ Favorite notes
- 📱 Responsive design
- 🎯 Modern and intuitive interface

## Tech Stack

### Frontend
- React
- React Router
- React Icons
- Axios
- CSS3 with dark theme

### Backend
- Node.js
- Express.js
- File-based storage (JSON)

## Installation

1. Install all dependencies:
```bash
npm run install-all
```

Or install separately:
```bash
# Root
npm install

# Backend
cd server
npm install

# Frontend
cd client
npm install
```

## Running the Application

### Development Mode (runs both frontend and backend)
```bash
npm run dev
```

### Or run separately:

**Backend:**
```bash
cd server
npm run dev
```

**Frontend:**
```bash
cd client
npm start
```

The app will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Project Structure

```
NoteWise/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.js
│   └── package.json
├── server/          # Express backend
│   ├── index.js
│   ├── data/        # JSON data storage
│   └── package.json
└── package.json     # Root package.json
```

## Color Scheme

- Background: #0f0f1e, #1a1a2e, #16213e
- Primary Blue: #3b82f6, #2563eb
- Accent Blue: #64b5f6, #90caf9
- Text: #ffffff, #e0e0e0, #9ca3af
- Borders: #2a2a3e

## API Endpoints

- `GET /api/notes` - Get all notes
- `GET /api/notes/:id` - Get single note
- `POST /api/notes` - Create new note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note
- `GET /api/categories` - Get all categories
- `GET /api/notes/search/:query` - Search notes

## License

MIT

