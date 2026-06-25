// ---------------------------------------------------------------------------
// API client — falls back to rich mock data when the backend is unreachable.
// Set NEXT_PUBLIC_API_URL to your FastAPI server to use real data.
// ---------------------------------------------------------------------------

export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// ─── Types ──────────────────────────────────────────────────────────────────

export interface Project {
  id: string;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
  status: "active" | "archived" | "processing";
  file_count?: number;
  transcription_count?: number;
}

export interface ProcessingQueueItem {
  id: string;
  project_id: string;
  project_name: string;
  task_type: "transcription" | "analysis" | "export";
  status: "queued" | "processing" | "completed" | "failed";
  progress: number;
  created_at: string;
  file_name?: string;
}

export interface DashboardStats {
  total_projects: number;
  processing_tasks: number;
  completed_transcriptions: number;
  total_files: number;
}

// ─── Mock Data ───────────────────────────────────────────────────────────────

const MOCK_PROJECTS: Project[] = [
  {
    id: "proj_1",
    name: "The Last Interview",
    description: "Documentary feature — interviews with three veterans of the film industry.",
    created_at: "2025-06-01T10:00:00Z",
    updated_at: "2025-06-20T14:32:00Z",
    status: "active",
    file_count: 12,
    transcription_count: 9,
  },
  {
    id: "proj_2",
    name: "City of Ghosts — Rough Cut",
    description: "Narrative short film. 22-minute cut with temp music.",
    created_at: "2025-05-14T08:00:00Z",
    updated_at: "2025-06-18T11:00:00Z",
    status: "processing",
    file_count: 7,
    transcription_count: 4,
  },
  {
    id: "proj_3",
    name: "Brand Manifesto 2025",
    description: "Client commercial — 60s hero spot and four cutdowns.",
    created_at: "2025-04-22T09:30:00Z",
    updated_at: "2025-06-10T16:45:00Z",
    status: "active",
    file_count: 25,
    transcription_count: 25,
  },
  {
    id: "proj_4",
    name: "Sundance Submission Cut",
    description: "Final festival export with color grade and deliverables.",
    created_at: "2025-03-05T13:00:00Z",
    updated_at: "2025-05-30T09:20:00Z",
    status: "archived",
    file_count: 3,
    transcription_count: 3,
  },
  {
    id: "proj_5",
    name: "Episode 4 — Deep Dive",
    description: "Long-form podcast episode. Raw interview footage, 3 hrs.",
    created_at: "2025-06-22T07:00:00Z",
    updated_at: "2025-06-25T08:10:00Z",
    status: "processing",
    file_count: 6,
    transcription_count: 1,
  },
  {
    id: "proj_6",
    name: "Archival Restoration Project",
    description: "16mm scans from the 1970s — digitisation and AI cleanup.",
    created_at: "2025-02-10T11:00:00Z",
    updated_at: "2025-04-15T14:00:00Z",
    status: "archived",
    file_count: 40,
    transcription_count: 18,
  },
];

const MOCK_QUEUE: ProcessingQueueItem[] = [
  {
    id: "task_1",
    project_id: "proj_2",
    project_name: "City of Ghosts — Rough Cut",
    task_type: "transcription",
    status: "processing",
    progress: 68,
    created_at: "2025-06-25T07:42:00Z",
    file_name: "interview_director_final.mov",
  },
  {
    id: "task_2",
    project_id: "proj_5",
    project_name: "Episode 4 — Deep Dive",
    task_type: "transcription",
    status: "processing",
    progress: 31,
    created_at: "2025-06-25T08:05:00Z",
    file_name: "ep4_raw_full.mp4",
  },
  {
    id: "task_3",
    project_id: "proj_1",
    project_name: "The Last Interview",
    task_type: "analysis",
    status: "queued",
    progress: 0,
    created_at: "2025-06-25T08:11:00Z",
    file_name: "interview_cinematographer.mp4",
  },
  {
    id: "task_4",
    project_id: "proj_3",
    project_name: "Brand Manifesto 2025",
    task_type: "export",
    status: "completed",
    progress: 100,
    created_at: "2025-06-24T22:00:00Z",
    file_name: "hero_60s_v3_final.mov",
  },
  {
    id: "task_5",
    project_id: "proj_6",
    project_name: "Archival Restoration Project",
    task_type: "transcription",
    status: "failed",
    progress: 12,
    created_at: "2025-06-24T20:30:00Z",
    file_name: "reel_04_scan_raw.tif",
  },
];

const MOCK_STATS: DashboardStats = {
  total_projects: 6,
  processing_tasks: 2,
  completed_transcriptions: 60,
  total_files: 93,
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

// ─── Public API ───────────────────────────────────────────────────────────────

export async function fetchProjects(): Promise<Project[]> {
  const data = await apiFetch<Project[]>("/api/projects");
  return data ?? MOCK_PROJECTS;
}

export async function fetchProject(id: string): Promise<Project | null> {
  const data = await apiFetch<Project>(`/api/projects/${id}`);
  return data ?? MOCK_PROJECTS.find((p) => p.id === id) ?? null;
}

export async function createProject(
  name: string,
  description: string
): Promise<Project | null> {
  const data = await apiFetch<Project>("/api/projects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, description }),
  });
  if (data) return data;
  // Mock fallback — return a fake created project
  return {
    id: `proj_${Date.now()}`,
    name,
    description,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    status: "active",
    file_count: 0,
    transcription_count: 0,
  };
}

export async function fetchProcessingQueue(): Promise<ProcessingQueueItem[]> {
  const data = await apiFetch<ProcessingQueueItem[]>("/api/queue");
  return data ?? MOCK_QUEUE;
}

export async function fetchStats(): Promise<DashboardStats> {
  const data = await apiFetch<DashboardStats>("/api/stats");
  return data ?? MOCK_STATS;
}

export async function cancelTask(taskId: string): Promise<boolean> {
  const data = await apiFetch<{ success: boolean }>(`/api/queue/${taskId}/cancel`, {
    method: "POST",
  });
  return data?.success ?? true; // optimistic mock
}
