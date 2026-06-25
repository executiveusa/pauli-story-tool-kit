import sys
import os
from pathlib import Path
from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import List, Optional
import json
from datetime import datetime

# Add parent directory to path to import storytoolkitai
sys.path.insert(0, str(Path(__file__).parent.parent))

from storytoolkitai.core.storytoolkitai import StoryToolkitAI
from storytoolkitai.core.toolkit_ops.projects import Project

app = FastAPI(
    title="StoryToolkitAI Backend",
    description="Web API for StoryToolkitAI - AI-powered film editing toolkit",
    version="1.0.0"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize StoryToolkitAI instance
try:
    toolkit = StoryToolkitAI()
except Exception as e:
    print(f"Warning: Could not initialize StoryToolkitAI: {e}")
    toolkit = None

# ==================== Models ====================

class ProjectCreate(BaseModel):
    name: str
    description: Optional[str] = None

class ProjectResponse(BaseModel):
    id: str
    name: str
    description: Optional[str]
    created_at: str
    updated_at: str
    status: str

class TranscriptionResponse(BaseModel):
    id: str
    project_id: str
    file_name: str
    status: str
    transcript: Optional[str]
    created_at: str

class ProcessingQueueItem(BaseModel):
    id: str
    project_id: str
    task_type: str
    status: str
    progress: int
    created_at: str

class HealthResponse(BaseModel):
    status: str
    message: str

# ==================== Health Check ====================

@app.get("/health", response_model=HealthResponse)
async def health_check():
    """Check if the API is running."""
    return {
        "status": "healthy",
        "message": "StoryToolkitAI Backend API is running"
    }

# ==================== Projects ====================

@app.get("/api/projects", response_model=List[ProjectResponse])
async def list_projects():
    """Get all projects."""
    try:
        if not toolkit:
            return []
        
        projects = toolkit.get_projects()
        return [
            {
                "id": p.id,
                "name": p.name,
                "description": getattr(p, 'description', ''),
                "created_at": getattr(p, 'created_at', datetime.now().isoformat()),
                "updated_at": getattr(p, 'updated_at', datetime.now().isoformat()),
                "status": getattr(p, 'status', 'active')
            }
            for p in projects
        ]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/projects", response_model=ProjectResponse)
async def create_project(project: ProjectCreate):
    """Create a new project."""
    try:
        if not toolkit:
            raise HTTPException(status_code=503, detail="Toolkit not initialized")
        
        new_project = toolkit.create_project(
            name=project.name,
            description=project.description or ""
        )
        
        return {
            "id": new_project.id,
            "name": new_project.name,
            "description": getattr(new_project, 'description', ''),
            "created_at": getattr(new_project, 'created_at', datetime.now().isoformat()),
            "updated_at": getattr(new_project, 'updated_at', datetime.now().isoformat()),
            "status": "active"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/projects/{project_id}", response_model=ProjectResponse)
async def get_project(project_id: str):
    """Get a specific project."""
    try:
        if not toolkit:
            raise HTTPException(status_code=503, detail="Toolkit not initialized")
        
        project = toolkit.get_project(project_id)
        if not project:
            raise HTTPException(status_code=404, detail="Project not found")
        
        return {
            "id": project.id,
            "name": project.name,
            "description": getattr(project, 'description', ''),
            "created_at": getattr(project, 'created_at', datetime.now().isoformat()),
            "updated_at": getattr(project, 'updated_at', datetime.now().isoformat()),
            "status": getattr(project, 'status', 'active')
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ==================== Transcription ====================

@app.post("/api/projects/{project_id}/transcribe")
async def transcribe_file(project_id: str, file: UploadFile = File(...)):
    """Upload and transcribe a media file."""
    try:
        if not toolkit:
            raise HTTPException(status_code=503, detail="Toolkit not initialized")
        
        # Save uploaded file
        file_path = f"/tmp/{file.filename}"
        with open(file_path, "wb") as f:
            contents = await file.read()
            f.write(contents)
        
        # Process transcription
        result = toolkit.transcribe(project_id, file_path)
        
        return {
            "id": result.get("id", ""),
            "project_id": project_id,
            "file_name": file.filename,
            "status": "completed",
            "transcript": result.get("transcript", ""),
            "created_at": datetime.now().isoformat()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ==================== Processing Queue ====================

@app.get("/api/queue", response_model=List[ProcessingQueueItem])
async def get_processing_queue():
    """Get current processing queue."""
    try:
        if not toolkit:
            return []
        
        queue = toolkit.get_processing_queue()
        return [
            {
                "id": item.get("id", ""),
                "project_id": item.get("project_id", ""),
                "task_type": item.get("task_type", ""),
                "status": item.get("status", ""),
                "progress": item.get("progress", 0),
                "created_at": item.get("created_at", datetime.now().isoformat())
            }
            for item in queue
        ]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/queue/{task_id}/cancel")
async def cancel_task(task_id: str):
    """Cancel a processing task."""
    try:
        if not toolkit:
            raise HTTPException(status_code=503, detail="Toolkit not initialized")
        
        result = toolkit.cancel_task(task_id)
        return {"success": result, "message": "Task cancelled"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ==================== Stats ====================

@app.get("/api/stats")
async def get_stats():
    """Get dashboard statistics."""
    try:
        if not toolkit:
            return {
                "total_projects": 0,
                "processing_tasks": 0,
                "completed_transcriptions": 0
            }
        
        return {
            "total_projects": len(toolkit.get_projects()),
            "processing_tasks": len(toolkit.get_processing_queue()),
            "completed_transcriptions": toolkit.get_transcription_count()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
