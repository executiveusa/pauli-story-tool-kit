# StoryToolkitAI Backend API

REST API server for StoryToolkitAI, exposing the Python core functionality to web and desktop applications.

## Features

- **Project Management** - Create and retrieve film editing projects
- **Transcription Processing** - Upload and transcribe media files
- **Processing Queue** - Monitor and manage active tasks
- **Real-time Updates** - Live status updates for processing tasks
- **RESTful API** - Standard HTTP endpoints with JSON responses

## Tech Stack

- **FastAPI** - Modern Python web framework
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation
- **CORS** - Cross-Origin Resource Sharing enabled

## Getting Started

### Prerequisites

- Python 3.9+
- StoryToolkitAI core installed (parent directory)

### Installation

```bash
cd backend
pip install -r requirements.txt
```

### Running the Server

```bash
python main.py
```

The API will be available at `http://localhost:8000`

### API Documentation

Visit `http://localhost:8000/docs` for interactive Swagger UI documentation.

## API Endpoints

### Health Check

- `GET /health` - Check API status

### Projects

- `GET /api/projects` - List all projects
- `POST /api/projects` - Create new project
- `GET /api/projects/{project_id}` - Get project details

### Transcription

- `POST /api/projects/{project_id}/transcribe` - Upload and transcribe a media file

### Processing Queue

- `GET /api/queue` - Get processing queue items
- `POST /api/queue/{task_id}/cancel` - Cancel a processing task

### Statistics

- `GET /api/stats` - Get dashboard statistics

## Request/Response Examples

### Create Project

```bash
curl -X POST http://localhost:8000/api/projects \
  -H "Content-Type: application/json" \
  -d '{"name":"My Film","description":"A test project"}'
```

Response:
```json
{
  "id": "proj_123",
  "name": "My Film",
  "description": "A test project",
  "created_at": "2024-06-23T10:00:00Z",
  "updated_at": "2024-06-23T10:00:00Z",
  "status": "active"
}
```

### Get Stats

```bash
curl http://localhost:8000/api/stats
```

Response:
```json
{
  "total_projects": 5,
  "processing_tasks": 2,
  "completed_transcriptions": 12
}
```

## Environment Variables

- `API_HOST` - Server host (default: 0.0.0.0)
- `API_PORT` - Server port (default: 8000)

## Development

### Hot Reload

The server supports auto-reload during development. Install with:

```bash
pip install uvicorn[standard]
```

Then run with:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Debugging

Enable debug logging:

```python
import logging
logging.basicConfig(level=logging.DEBUG)
```

## Deployment

### Docker

Create a Dockerfile:

```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

CMD ["python", "main.py"]
```

### Vercel

Deploy with `vercel --prod`

## CORS Configuration

The API allows requests from all origins. To restrict, modify in `main.py`:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://yourdomain.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## Error Handling

All endpoints return standard HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

Error responses include a detail message:

```json
{
  "detail": "Project not found"
}
```

## License

This project is part of StoryToolkitAI.
