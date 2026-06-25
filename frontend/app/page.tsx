"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import ProjectCard from "@/components/ProjectCard";
import { fetchProjects, fetchStats, Project, DashboardStats } from "@/lib/api";
import Link from "next/link";

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    total_projects: 0,
    processing_tasks: 0,
    completed_transcriptions: 0,
  });
  const [loading, setLoading] = useState(true);
  const [isCreatingProject, setIsCreatingProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const [projectsData, statsData] = await Promise.all([
        fetchProjects(),
        fetchStats(),
      ]);
      setProjects(projectsData);
      setStats(statsData);
      setLoading(false);
    };

    loadData();
    // Refresh every 5 seconds
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 space-y-8">
        {/* Hero Section */}
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Welcome to StoryToolkitAI
          </h1>
          <p className="text-foreground-muted text-lg">
            AI-powered film editing and transcription platform
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Total Projects */}
          <div className="p-6 rounded-lg border border-border bg-surface hover:border-primary/50 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-foreground-muted text-sm font-medium">
                Total Projects
              </h3>
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground">
              {stats.total_projects}
            </p>
          </div>

          {/* Processing Tasks */}
          <div className="p-6 rounded-lg border border-border bg-surface hover:border-primary/50 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-foreground-muted text-sm font-medium">
                Processing Tasks
              </h3>
              <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-accent"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground">
              {stats.processing_tasks}
            </p>
          </div>

          {/* Completed Transcriptions */}
          <div className="p-6 rounded-lg border border-border bg-surface hover:border-primary/50 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-foreground-muted text-sm font-medium">
                Transcriptions
              </h3>
              <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-success"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground">
              {stats.completed_transcriptions}
            </p>
          </div>
        </div>

        {/* Create Project Section */}
        <div className="p-6 rounded-lg border border-border bg-surface">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Create New Project
          </h2>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Project name..."
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              className="flex-1 px-4 py-2 rounded-lg bg-background border border-border text-foreground placeholder-foreground-muted focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              onClick={() => setIsCreatingProject(true)}
              disabled={!newProjectName.trim()}
              className="px-6 py-2 rounded-lg bg-primary hover:bg-primary-dark text-white font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground">Projects</h2>
            <Link
              href="/projects"
              className="text-primary hover:text-primary-light transition-colors text-sm font-medium"
            >
              View All →
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="h-48 rounded-lg bg-surface border border-border animate-pulse"
                />
              ))}
            </div>
          ) : projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.slice(0, 6).map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="p-8 text-center rounded-lg border border-border border-dashed bg-surface/50">
              <svg
                className="w-12 h-12 text-foreground-muted mx-auto mb-3 opacity-50"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m0 0h6m0 0a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-foreground-muted">No projects yet</p>
              <p className="text-sm text-foreground-muted">
                Create your first project to get started
              </p>
            </div>
          )}
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/projects" className="group">
            <div className="p-6 rounded-lg border border-border bg-surface hover:border-primary/50 hover:bg-surface-hover transition-all">
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                All Projects
              </h3>
              <p className="text-foreground-muted text-sm">
                View, edit, and manage all your projects
              </p>
            </div>
          </Link>

          <Link href="/processing" className="group">
            <div className="p-6 rounded-lg border border-border bg-surface hover:border-primary/50 hover:bg-surface-hover transition-all">
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                Processing Queue
              </h3>
              <p className="text-foreground-muted text-sm">
                Monitor and manage active processing tasks
              </p>
            </div>
          </Link>
        </div>
      </div>
    </main>
  );
}
