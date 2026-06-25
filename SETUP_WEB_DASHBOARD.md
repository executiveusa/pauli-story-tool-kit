# StoryToolkitAI Web Dashboard - Setup Guide

This guide will help you set up and run the new web-based dashboard for StoryToolkitAI.

## Architecture Overview

```
┌─────────────────┐
│  Web Browser    │
│  (Next.js App)  │
└────────┬────────┘
         │
         │ HTTP/JSON
         │
┌────────▼────────────────┐
│  FastAPI Backend Server │
│  (Python - Port 8000)   │
└────────┬────────────────┘
         │
         │ Python Objects
         │
┌────────▼──────────────────────┐
│  StoryToolkitAI Core          │
│  (Python - Main Logic)        │
└───────────────────────────────┘
```

## Quick Start

### 1. Start the Backend API

Open a terminal and run:

```bash
cd /path/to/pauli-story-tool-kit/backend
pip install -r requirements.txt
python main.py
```

The backend will start at `http://localhost:8000`

Check it's working:
```bash
curl http://localhost:8000/health
```

You should see:
```json
{"status": "healthy", "message": "StoryToolkitAI Backend API is running"}
```

### 2. Start the Frontend

In a new terminal, run:

```bash
cd /path/to/pauli-story-tool-kit/frontend
npm run dev
```

The frontend will start at `http://localhost:3000`

### 3. Open in Browser

Navigate to `http://localhost:3000` and you'll see the dashboard!

## Frontend Features

### Dashboard (Home Page)
- View statistics: total projects, processing tasks, completed transcriptions
- Quick create project form
- Recently updated projects grid
- Fast links to projects and processing queue

### Projects Page
- Full project list with search
- Create new projects with modal
- View project cards with status, description, and timestamps
- Click any project to view details

### Processing Queue Page
- Monitor active transcription and processing tasks
- Real-time progress bars for each task
- Cancel active tasks
- View completed and failed task history

## API Endpoints

### Available Endpoints

```
GET  /health                              - API health check
GET  /api/projects                        - List all projects
POST /api/projects                        - Create new project
GET  /api/projects/{project_id}          - Get project details
POST /api/projects/{project_id}/transcribe - Upload & transcribe file
GET  /api/queue                           - Get processing queue
POST /api/queue/{task_id}/cancel         - Cancel a task
GET  /api/stats                           - Get dashboard stats
```

### Example API Calls

**Create a project:**
```bash
curl -X POST http://localhost:8000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My First Film",
    "description": "A sample project"
  }'
```

**Get all projects:**
```bash
curl http://localhost:8000/api/projects
```

**Get stats:**
```bash
curl http://localhost:8000/api/stats
```

## Configuration

### Frontend Environment

Edit `frontend/.env.local`:

```env
# Change this if your backend is running on a different URL
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend Configuration

Edit `backend/main.py` to customize:

- Server host and port
- CORS allowed origins
- API prefix paths
- Logging levels

## Development

### Adding New Features

1. **Backend (Python):**
   - Add new endpoint in `backend/main.py`
   - Create corresponding Pydantic model for request/response
   - Test with curl or Postman

2. **Frontend (React/Next.js):**
   - Add API call in `frontend/lib/api.ts`
   - Create component in `frontend/components/`
   - Use in pages under `frontend/app/`

### File Structure

```
pauli-story-tool-kit/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── requirements.txt      # Python dependencies
│   └── README.md            # Backend docs
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx         # Dashboard home
│   │   ├── projects/        # Projects page
│   │   ├── processing/      # Queue monitoring
│   │   ├── layout.tsx       # Root layout
│   │   └── globals.css      # Design tokens
│   ├── components/
│   │   ├── Header.tsx       # Navigation
│   │   └── ProjectCard.tsx  # Project cards
│   ├── lib/
│   │   ├── api.ts          # API client
│   │   └── utils.ts        # Utilities
│   ├── package.json        # Dependencies
│   └── README.md           # Frontend docs
│
├── storytoolkitai/         # Main Python core
├── UI/                     # Desktop UI
└── SETUP_WEB_DASHBOARD.md  # This file
```

## Troubleshooting

### "Cannot connect to backend"

1. Make sure backend is running on port 8000
2. Check `frontend/.env.local` has correct API URL
3. Verify no firewall is blocking localhost:8000

```bash
# Test connectivity
curl http://localhost:8000/health
```

### "CORS error" in browser console

The backend CORS is set to allow all origins (`*`). If you're getting errors:

1. Check browser console for exact error
2. Verify backend is running
3. Clear browser cache and reload

### Projects not showing

1. Verify backend is initialized: `curl http://localhost:8000/api/stats`
2. Check browser console for API errors
3. Ensure you've created projects via the UI or API

### Slow dashboard

The dashboard refreshes every 5 seconds. To adjust:

1. Edit `frontend/app/page.tsx`
2. Change interval: `const interval = setInterval(loadData, 5000);`
3. (5000 = 5 seconds, 3000 = 3 seconds)

## Production Deployment

### Deploy Backend

**Vercel (Python):**
```bash
cd backend
vercel deploy
```

**Docker:**
```bash
docker build -t storytoolkit-backend .
docker run -p 8000:8000 storytoolkit-backend
```

### Deploy Frontend

**Vercel:**
```bash
cd frontend
vercel deploy
```

**Update API URL for production:**
```bash
# frontend/.env.local or environment variables
NEXT_PUBLIC_API_URL=https://your-api.vercel.app
```

## Next Steps

1. ✅ Set up and run both servers
2. 📋 Create some test projects
3. 📤 Upload media files for transcription
4. 🎬 Explore the dashboard features
5. 🚀 Deploy to production when ready

## Support

For issues or questions:
1. Check the READMEs in `backend/` and `frontend/`
2. Review console logs and error messages
3. Visit the API docs at `http://localhost:8000/docs` (Swagger UI)
4. Check the original StoryToolkitAI README.md

## Architecture Details

### Backend (FastAPI)

- Exposes Python `StoryToolkitAI` core as REST API
- CORS enabled for browser requests
- JSON request/response format
- Automatic API documentation at `/docs`

### Frontend (Next.js 16)

- Modern React with TypeScript
- Tailwind CSS for styling
- Real-time data fetching with polling
- Responsive mobile-first design
- Dark mode optimized interface

### Design System

**Colors:**
- Primary: Cyan (#06b6d4) - Main actions and highlights
- Accent: Violet (#8b5cf6) - Secondary interactions
- Success: Green (#10b981) - Completed tasks
- Warning: Amber (#f59e0b) - Warnings
- Destructive: Red (#ef4444) - Errors and destructive actions

**Typography:**
- Headings: Geist Sans Bold
- Body: Geist Sans Regular
- Monospace: Geist Mono

---

Happy filmmaking with StoryToolkitAI! 🎬✨
