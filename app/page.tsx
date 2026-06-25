"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { fetchProjects, fetchStats, fetchProcessingQueue, Project, DashboardStats, ProcessingQueueItem } from "@/lib/api";
import { formatRelativeTime } from "@/lib/utils";

function StatCard({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string | number;
  sub?: string;
  accent: string;
}) {
  return (
    <div className="card p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--foreground-muted)" }}>
          {label}
        </span>
        <div className="w-2 h-2 rounded-full" style={{ background: accent }} />
      </div>
      <p className="text-3xl font-bold font-mono" style={{ color: "var(--foreground)" }}>
        {value}
      </p>
      {sub && (
        <p className="text-xs" style={{ color: "var(--foreground-muted)" }}>
          {sub}
        </p>
      )}
    </div>
  );
}

function QueueRow({ item }: { item: ProcessingQueueItem }) {
  const statusStyles: Record<string, { color: string; bg: string; label: string }> = {
    processing: { color: "var(--primary)", bg: "var(--primary-dim)", label: "Processing" },
    queued:     { color: "var(--warning)", bg: "var(--warning-dim)", label: "Queued" },
    completed:  { color: "var(--success)", bg: "var(--success-dim)", label: "Done" },
    failed:     { color: "var(--destructive)", bg: "var(--destructive-dim)", label: "Failed" },
  };
  const s = statusStyles[item.status] ?? statusStyles.queued;

  return (
    <div className="flex items-center gap-4 py-3 border-b last:border-0" style={{ borderColor: "var(--border)" }}>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate" style={{ color: "var(--foreground)" }}>
          {item.file_name ?? "—"}
        </p>
        <p className="text-xs truncate" style={{ color: "var(--foreground-muted)" }}>
          {item.project_name} · {item.task_type}
        </p>
      </div>
      {item.status === "processing" && (
        <div className="w-24 shrink-0">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${item.progress}%`, background: "var(--primary)" }}
            />
          </div>
          <p className="text-xs mt-1 text-right font-mono" style={{ color: "var(--foreground-muted)" }}>
            {item.progress}%
          </p>
        </div>
      )}
      <span
        className="badge shrink-0"
        style={{ color: s.color, background: s.bg }}
      >
        {s.label}
      </span>
    </div>
  );
}

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [queue, setQueue] = useState<ProcessingQueueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState("");
  const [creating, setCreating] = useState(false);

  const load = async () => {
    const [p, s, q] = await Promise.all([fetchProjects(), fetchStats(), fetchProcessingQueue()]);
    setProjects(p);
    setStats(s);
    setQueue(q);
    setLoading(false);
  };

  useEffect(() => {
    load();
    const t = setInterval(load, 8000);
    return () => clearInterval(t);
  }, []);

  const handleCreate = async () => {
    if (!newName.trim()) return;
    setCreating(true);
    const { createProject } = await import("@/lib/api");
    const proj = await createProject(newName.trim(), "");
    if (proj) setProjects((prev) => [proj, ...prev]);
    setNewName("");
    setCreating(false);
    if (stats) setStats({ ...stats, total_projects: stats.total_projects + 1 });
  };

  const activeQueue = queue.filter((q) => q.status === "processing" || q.status === "queued");

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Page header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
            Dashboard
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--foreground-muted)" }}>
            Overview of your projects and processing activity
          </p>
        </div>
        {/* API status pill */}
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium shrink-0"
          style={{ background: "var(--warning-dim)", color: "var(--warning)" }}
        >
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--warning)" }} />
          Mock data — backend offline
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Projects" value={loading ? "—" : (stats?.total_projects ?? 0)} sub="Total created" accent="var(--primary)" />
        <StatCard label="Processing" value={loading ? "—" : (stats?.processing_tasks ?? 0)} sub="Active tasks" accent="var(--warning)" />
        <StatCard label="Transcriptions" value={loading ? "—" : (stats?.completed_transcriptions ?? 0)} sub="Completed" accent="var(--success)" />
        <StatCard label="Files" value={loading ? "—" : (stats?.total_files ?? 0)} sub="Total ingested" accent="var(--accent)" />
      </div>

      {/* Main two-column grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent projects — 2/3 width */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold" style={{ color: "var(--foreground)" }}>
              Recent Projects
            </h2>
            <Link
              href="/projects"
              className="text-xs font-medium transition-opacity hover:opacity-70"
              style={{ color: "var(--primary)" }}
            >
              View all
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="card h-36 animate-pulse" />
              ))}
            </div>
          ) : projects.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {projects.slice(0, 4).map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          ) : (
            <div
              className="card flex flex-col items-center justify-center py-16 gap-3"
              style={{ borderStyle: "dashed" }}
            >
              <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" style={{ color: "var(--foreground-subtle)" }}>
                <path strokeLinecap="round" d="M12 4v16m8-8H4" />
              </svg>
              <p className="text-sm" style={{ color: "var(--foreground-muted)" }}>
                No projects yet
              </p>
            </div>
          )}
        </div>

        {/* Right column — queue + quick create */}
        <div className="space-y-4">
          {/* Quick create */}
          <div className="card p-4 space-y-3">
            <h2 className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
              New Project
            </h2>
            <input
              type="text"
              placeholder="Project name…"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCreate()}
              className="w-full px-3 py-2 rounded-lg text-sm outline-none transition-colors"
              style={{
                background: "var(--background)",
                border: "1px solid var(--border)",
                color: "var(--foreground)",
              }}
            />
            <button
              onClick={handleCreate}
              disabled={!newName.trim() || creating}
              className="w-full py-2 rounded-lg text-sm font-semibold transition-opacity disabled:opacity-40"
              style={{ background: "var(--primary)", color: "var(--background)" }}
            >
              {creating ? "Creating…" : "Create Project"}
            </button>
          </div>

          {/* Active queue */}
          <div className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                Active Queue
              </h2>
              <Link
                href="/processing"
                className="text-xs font-medium transition-opacity hover:opacity-70"
                style={{ color: "var(--primary)" }}
              >
                View all
              </Link>
            </div>
            {activeQueue.length > 0 ? (
              activeQueue.slice(0, 4).map((item) => (
                <QueueRow key={item.id} item={item} />
              ))
            ) : (
              <p className="text-xs py-4 text-center" style={{ color: "var(--foreground-muted)" }}>
                No active tasks
              </p>
            )}
          </div>

          {/* Connect backend CTA */}
          <div
            className="card p-4 space-y-2"
            style={{ borderColor: "var(--primary-border)", background: "var(--primary-dim)" }}
          >
            <p className="text-xs font-semibold" style={{ color: "var(--primary)" }}>
              Connect your backend
            </p>
            <p className="text-xs leading-relaxed" style={{ color: "var(--foreground-muted)" }}>
              Set <code className="font-mono text-xs" style={{ color: "var(--foreground)" }}>NEXT_PUBLIC_API_URL</code> to your FastAPI server to use real data.
            </p>
            <code
              className="block text-xs font-mono px-2 py-1.5 rounded"
              style={{ background: "var(--background)", color: "var(--foreground-muted)" }}
            >
              http://localhost:8000
            </code>
          </div>
        </div>
      </div>
    </div>
  );
}
