"use client";

import { useEffect, useState } from "react";
import { fetchProcessingQueue, cancelTask, ProcessingQueueItem } from "@/lib/api";
import { formatRelativeTime } from "@/lib/utils";

const STATUS_META: Record<string, { label: string; color: string; bg: string }> = {
  processing: { label: "Processing", color: "var(--primary)",     bg: "var(--primary-dim)" },
  queued:     { label: "Queued",     color: "var(--warning)",     bg: "var(--warning-dim)" },
  completed:  { label: "Completed",  color: "var(--success)",     bg: "var(--success-dim)" },
  failed:     { label: "Failed",     color: "var(--destructive)", bg: "var(--destructive-dim)" },
};

const TASK_ICONS: Record<string, React.ReactNode> = {
  transcription: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path strokeLinecap="round" d="M9 12h6m-6 4h6M7 8h10M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z" />
    </svg>
  ),
  analysis: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path strokeLinecap="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  export: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path strokeLinecap="round" d="M12 16v-8m0 0l-3 3m3-3l3 3M3 17v2a2 2 0 002 2h14a2 2 0 002-2v-2" />
    </svg>
  ),
};

function TaskRow({
  item,
  onCancel,
  cancelling,
}: {
  item: ProcessingQueueItem;
  onCancel: (id: string) => void;
  cancelling: boolean;
}) {
  const meta = STATUS_META[item.status] ?? STATUS_META.queued;
  const canCancel = item.status === "processing" || item.status === "queued";

  return (
    <div className="card p-4 space-y-3 card-hover">
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
          style={{ background: meta.bg, color: meta.color }}
        >
          {TASK_ICONS[item.task_type] ?? TASK_ICONS.transcription}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate" style={{ color: "var(--foreground)" }}>
            {item.file_name ?? "Unknown file"}
          </p>
          <p className="text-xs mt-0.5 truncate" style={{ color: "var(--foreground-muted)" }}>
            {item.project_name} &middot; {item.task_type}
          </p>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3 shrink-0">
          <span
            className="badge"
            style={{ color: meta.color, background: meta.bg }}
          >
            {meta.label}
          </span>
          {canCancel && (
            <button
              onClick={() => onCancel(item.id)}
              disabled={cancelling}
              className="text-xs px-2.5 py-1 rounded-lg font-medium transition-opacity hover:opacity-70 disabled:opacity-40"
              style={{ background: "var(--destructive-dim)", color: "var(--destructive)" }}
            >
              {cancelling ? "…" : "Cancel"}
            </button>
          )}
        </div>
      </div>

      {/* Progress bar — only when processing */}
      {item.status === "processing" && (
        <div className="space-y-1.5">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${item.progress}%`, background: "var(--primary)" }}
            />
          </div>
          <div className="flex justify-between text-xs font-mono" style={{ color: "var(--foreground-muted)" }}>
            <span>{item.progress}% complete</span>
            <span>{formatRelativeTime(item.created_at)}</span>
          </div>
        </div>
      )}

      {/* Failed error hint */}
      {item.status === "failed" && (
        <p className="text-xs px-3 py-1.5 rounded-lg" style={{ background: "var(--destructive-dim)", color: "var(--destructive)" }}>
          Task failed after {item.progress}% &mdash; check backend logs
        </p>
      )}

      {/* Completed timestamp */}
      {item.status === "completed" && (
        <p className="text-xs" style={{ color: "var(--foreground-muted)" }}>
          Completed &middot; {formatRelativeTime(item.created_at)}
        </p>
      )}

      {/* Queued */}
      {item.status === "queued" && (
        <p className="text-xs" style={{ color: "var(--foreground-muted)" }}>
          Waiting in queue &middot; added {formatRelativeTime(item.created_at)}
        </p>
      )}
    </div>
  );
}

export default function ProcessingPage() {
  const [queue, setQueue] = useState<ProcessingQueueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState<string | null>(null);
  const [tab, setTab] = useState<"active" | "all">("active");

  const load = async () => {
    const data = await fetchProcessingQueue();
    setQueue(data);
    setLoading(false);
  };

  useEffect(() => {
    load();
    const t = setInterval(load, 4000);
    return () => clearInterval(t);
  }, []);

  const handleCancel = async (id: string) => {
    setCancelling(id);
    const ok = await cancelTask(id);
    if (ok) setQueue((prev) => prev.filter((i) => i.id !== id));
    setCancelling(null);
  };

  const processing = queue.filter((i) => i.status === "processing");
  const queued     = queue.filter((i) => i.status === "queued");
  const completed  = queue.filter((i) => i.status === "completed");
  const failed     = queue.filter((i) => i.status === "failed");
  const active     = [...processing, ...queued];
  const displayed  = tab === "active" ? active : queue;

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-6">
      {/* Page header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
            Processing Queue
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--foreground-muted)" }}>
            Live view of all transcription and analysis tasks
          </p>
        </div>
        <button
          onClick={load}
          className="p-2 rounded-lg transition-colors"
          style={{ background: "var(--surface)", color: "var(--foreground-muted)" }}
          title="Refresh"
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" d="M4 4v5h5M20 20v-5h-5M4 9a9 9 0 0116 0M20 15a9 9 0 01-16 0" />
          </svg>
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Processing", count: processing.length, color: "var(--primary)",     bg: "var(--primary-dim)" },
          { label: "Queued",     count: queued.length,     color: "var(--warning)",     bg: "var(--warning-dim)" },
          { label: "Completed",  count: completed.length,  color: "var(--success)",     bg: "var(--success-dim)" },
          { label: "Failed",     count: failed.length,     color: "var(--destructive)", bg: "var(--destructive-dim)" },
        ].map((s) => (
          <div key={s.label} className="card p-4 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: s.bg }}>
              <span className="text-base font-bold font-mono" style={{ color: s.color }}>{s.count}</span>
            </div>
            <span className="text-xs font-medium" style={{ color: "var(--foreground-muted)" }}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Tab bar */}
      <div className="flex items-center gap-1 p-1 rounded-lg w-fit" style={{ background: "var(--surface)" }}>
        {(["active", "all"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="px-4 py-1.5 rounded-md text-xs font-semibold capitalize transition-colors"
            style={{
              background: tab === t ? "var(--surface-2)" : "transparent",
              color: tab === t ? "var(--foreground)" : "var(--foreground-muted)",
            }}
          >
            {t === "active" ? `Active (${active.length})` : `All (${queue.length})`}
          </button>
        ))}
      </div>

      {/* Task list */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="card h-20 animate-pulse" />
          ))}
        </div>
      ) : displayed.length > 0 ? (
        <div className="space-y-3">
          {displayed.map((item) => (
            <TaskRow
              key={item.id}
              item={item}
              onCancel={handleCancel}
              cancelling={cancelling === item.id}
            />
          ))}
        </div>
      ) : (
        <div className="card flex flex-col items-center justify-center py-16 gap-3" style={{ borderStyle: "dashed" }}>
          <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" style={{ color: "var(--foreground-subtle)" }}>
            <path strokeLinecap="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm" style={{ color: "var(--foreground-muted)" }}>
            {tab === "active" ? "No active tasks — queue is clear" : "No tasks found"}
          </p>
        </div>
      )}
    </div>
  );
}
