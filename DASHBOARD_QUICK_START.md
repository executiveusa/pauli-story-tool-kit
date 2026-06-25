# 🚀 StoryToolkitAI Web Dashboard - Quick Start Guide

## What You Just Got

A **professional web-based control center** for StoryToolkitAI that lets you:
- 📁 Create and manage film editing projects
- ⚙️ Monitor AI transcription tasks in real-time  
- 📊 View dashboard statistics and project history
- 🎬 Access everything from your web browser

## One-Minute Setup

### Step 1: Start the Backend (Terminal 1)
```bash
cd backend
pip install -r requirements.txt
python main.py
```
✅ Backend running at: `http://localhost:8000`

### Step 2: Start the Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```
✅ Frontend running at: `http://localhost:3000`

### Step 3: Open in Browser
```
http://localhost:3000
```
🎉 **That's it! Your dashboard is live.**

## 📍 What You See

### Dashboard (Home)
- **Statistics**: Total projects, active tasks, completed transcriptions
- **Quick Create**: Fast project creation right on the home page
- **Recent Projects**: Grid showing your latest projects
- **Navigation**: Quick links to Projects and Processing Queue

### Projects Page
- **List View**: All your projects in a searchable grid
- **Search**: Find projects by name
- **Create Modal**: Add new projects with name and description
- **Project Cards**: Show status, dates, and descriptions

### Processing Queue
- **Active Tasks**: Real-time progress bars for ongoing work
- **Statistics**: Count of active, completed, and failed tasks
- **Task History**: View recently completed and failed tasks
- **Cancel Buttons**: Stop tasks that are in progress

## 🎨 Design

- **Dark mode by default** - Easy on the eyes for long work sessions
- **Cyan accents** - Modern, professional look
- **Responsive** - Works on desktop, tablet, phone
- **Fast** - Optimized for instant navigation

## 🔌 How It Works

```
Your Browser
    ↓
Next.js Frontend (React)
    ↓ (HTTP Requests)
FastAPI Backend (Python)
    ↓
StoryToolkitAI Core
```

The frontend sends HTTP requests to the backend, which talks to the Python core.

## 📡 API Endpoints

The backend exposes these endpoints:

```
GET  /health                              Health check
GET  /api/projects                        List all projects
POST /api/projects                        Create new project
GET  /api/projects/{project_id}          Get project details
POST /api/projects/{project_id}/transcribe Upload & transcribe
GET  /api/queue                           Get processing queue
POST /api/queue/{task_id}/cancel         Cancel a task
GET  /api/stats                           Get statistics
```

### Try It Out

```bash
# Check if backend is running
curl http://localhost:8000/health

# Get stats
curl http://localhost:8000/api/stats

# Create a project
curl -X POST http://localhost:8000/api/projects \
  -H "Content-Type: application/json" \
  -d '{"name":"My Test Film","description":"Testing the dashboard"}'

# View API docs in browser
http://localhost:8000/docs
```

## 🎯 Next Steps

1. ✅ Backend running
2. ✅ Frontend running  
3. 🔄 Create some test projects
4. 🔄 Upload media files for transcription
5. 🔄 Monitor processing in the queue
6. 🚀 Deploy to production (optional)

## 📁 File Structure

```
pauli-story-tool-kit/
│
├── backend/                    ← REST API Server (Python)
│   ├── main.py                 FastAPI app
│   ├── requirements.txt        Python dependencies
│   └── README.md               Backend docs
│
├── frontend/                   ← Web Dashboard (Next.js)
│   ├── app/                    Pages and layout
│   ├── components/             Reusable UI components
│   ├── lib/                    API client & utilities
│   ├── package.json            Dependencies
│   └── README.md               Frontend docs
│
├── storytoolkitai/             Python core (your main app)
├── UI/                         Desktop UI (CustomTkinter)
│
├── SETUP_WEB_DASHBOARD.md      Detailed setup guide
├── WEB_DASHBOARD_SUMMARY.md    Implementation summary
└── DASHBOARD_QUICK_START.md    This file
```

## 🔧 Configuration

### Change API URL

If your backend is on a different machine:

Edit `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://your-server:8000
```

### Change Backend Port

Edit `backend/main.py`:
```python
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)  # Change 8000 here
```

## 🚀 Production Deployment

### Deploy Frontend to Vercel

```bash
cd frontend
vercel deploy
# Update .env.local with production API URL
```

### Deploy Backend

Option 1 - Vercel (Python)
```bash
cd backend
vercel deploy
```

Option 2 - Docker
```bash
cd backend
docker build -t storytoolkit .
docker run -p 8000:8000 storytoolkit
```

Option 3 - Your Server
```bash
# Install Python 3.9+
python -m venv venv
source venv/bin/activate  # or: venv\Scripts\activate on Windows
pip install -r requirements.txt
python main.py
```

## ⚠️ Troubleshooting

### "Cannot connect to backend"
- Make sure backend is running: `curl http://localhost:8000/health`
- Check `frontend/.env.local` has correct API URL
- No firewall blocking port 8000

### "Projects not showing"
- Backend must be initialized with projects
- Check browser console for API errors
- Verify: `curl http://localhost:8000/api/stats`

### "CORS errors"
- Backend allows all origins by default (it's safe for local use)
- For production, restrict CORS in `backend/main.py`

### "Slow performance"
- Dashboard refreshes every 5 seconds
- Edit `frontend/app/page.tsx` to change refresh rate
- Reduce to 3000ms for faster updates: `const interval = setInterval(loadData, 3000);`

## 📚 Learn More

- **Detailed Setup**: See `SETUP_WEB_DASHBOARD.md`
- **Backend API**: See `backend/README.md`
- **Frontend Code**: See `frontend/README.md`
- **API Docs**: Visit `http://localhost:8000/docs` (Swagger UI)

## 🎓 How It's Built

### Frontend Stack
- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **HTTP Fetch** - API calls

### Backend Stack
- **FastAPI** - Python web framework
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation
- **CORS** - Cross-origin support

## 📞 Support

1. Check the logs (terminal output)
2. Check browser console (F12)
3. Review the detailed guides in the repo
4. Check API docs at `http://localhost:8000/docs`

## 🎬 You're All Set!

Your web dashboard is ready to go. Start by:
1. Creating a project in the dashboard
2. Uploading a media file for transcription
3. Watching it process in the queue
4. Viewing the results

**Enjoy building with StoryToolkitAI!** 🎉

---

**Dashboard URL**: http://localhost:3000  
**Backend API**: http://localhost:8000  
**API Docs**: http://localhost:8000/docs
