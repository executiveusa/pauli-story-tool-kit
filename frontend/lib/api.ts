const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface Project {
  id: string;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
  status: string;
}

export interface ProcessingQueueItem {
  id: string;
  project_id: string;
  task_type: string;
  status: string;
  progress: number;
  created_at: string;
}

export interface DashboardStats {
  total_projects: number;
  processing_tasks: number;
  completed_transcriptions: number;
}

export async function fetchProjects(): Promise<Project[]> {
  try {
    const response = await fetch(`${API_BASE}/api/projects`);
    if (!response.ok) throw new Error("Failed to fetch projects");
    return await response.json();
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
}

export async function fetchProject(id: string): Promise<Project | null> {
  try {
    const response = await fetch(`${API_BASE}/api/projects/${id}`);
    if (!response.ok) throw new Error("Failed to fetch project");
    return await response.json();
  } catch (error) {
    console.error("Error fetching project:", error);
    return null;
  }
}

export async function createProject(
  name: string,
  description: string
): Promise<Project | null> {
  try {
    const response = await fetch(`${API_BASE}/api/projects`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, description }),
    });
    if (!response.ok) throw new Error("Failed to create project");
    return await response.json();
  } catch (error) {
    console.error("Error creating project:", error);
    return null;
  }
}

export async function fetchProcessingQueue(): Promise<ProcessingQueueItem[]> {
  try {
    const response = await fetch(`${API_BASE}/api/queue`);
    if (!response.ok) throw new Error("Failed to fetch queue");
    return await response.json();
  } catch (error) {
    console.error("Error fetching queue:", error);
    return [];
  }
}

export async function fetchStats(): Promise<DashboardStats> {
  try {
    const response = await fetch(`${API_BASE}/api/stats`);
    if (!response.ok) throw new Error("Failed to fetch stats");
    return await response.json();
  } catch (error) {
    console.error("Error fetching stats:", error);
    return {
      total_projects: 0,
      processing_tasks: 0,
      completed_transcriptions: 0,
    };
  }
}

export async function cancelTask(taskId: string): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE}/api/queue/${taskId}/cancel`, {
      method: "POST",
    });
    return response.ok;
  } catch (error) {
    console.error("Error cancelling task:", error);
    return false;
  }
}
