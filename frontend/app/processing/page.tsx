"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import {
  fetchProcessingQueue,
  cancelTask,
  ProcessingQueueItem,
} from "@/lib/api";
import { formatDate, formatTime, getProgressColor } from "@/lib/utils";

export default function ProcessingPage() {
  const [queue, setQueue] = useState<ProcessingQueueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingTask, setCancellingTask] = useState<string | null>(null);

  useEffect(() => {
    const loadQueue = async () => {
      setLoading(true);
      const data = await fetchProcessingQueue();
      setQueue(data);
      setLoading(false);
    };

    loadQueue();
    const interval = setInterval(loadQueue, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleCancelTask = async (taskId: string) => {
    setCancellingTask(taskId);
    const success = await cancelTask(taskId);
    if (success) {
      setQueue(queue.filter((item) => item.id !== taskId));
    }
    setCancellingTask(null);
  };

  const activeQueue = queue.filter((item) => item.status === "processing");
  const completedQueue = queue.filter((item) => item.status === "completed");
  const failedQueue = queue.filter((item) => item.status === "failed");

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Processing Queue
          </h1>
          <p className="text-foreground-muted mt-1">
            Monitor and manage active processing tasks
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg border border-border bg-surface">
            <p className="text-foreground-muted text-sm mb-1">Active Tasks</p>
            <p className="text-2xl font-bold text-primary">{activeQueue.length}</p>
          </div>
          <div className="p-4 rounded-lg border border-border bg-surface">
            <p className="text-foreground-muted text-sm mb-1">Completed</p>
            <p className="text-2xl font-bold text-success">
              {completedQueue.length}
            </p>
          </div>
          <div className="p-4 rounded-lg border border-border bg-surface">
            <p className="text-foreground-muted text-sm mb-1">Failed</p>
            <p className="text-2xl font-bold text-destructive">
              {failedQueue.length}
            </p>
          </div>
        </div>

        {/* Active Tasks */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Active Tasks</h2>

          {loading ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="h-24 rounded-lg bg-surface border border-border animate-pulse"
                />
              ))}
            </div>
          ) : activeQueue.length > 0 ? (
            <div className="space-y-3">
              {activeQueue.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-lg border border-border bg-surface space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {item.task_type}
                      </h3>
                      <p className="text-sm text-foreground-muted">
                        Project ID: {item.project_id}
                      </p>
                    </div>
                    <button
                      onClick={() => handleCancelTask(item.id)}
                      disabled={cancellingTask === item.id}
                      className="px-3 py-1.5 rounded bg-destructive/20 text-destructive hover:bg-destructive/30 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {cancellingTask === item.id ? "Cancelling..." : "Cancel"}
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground-muted">Progress</span>
                      <span className="text-foreground font-medium">
                        {item.progress}%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-hover overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 ${getProgressColor(
                          item.progress
                        )}`}
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>

                  <p className="text-xs text-foreground-muted">
                    Created: {formatDate(item.created_at)} at{" "}
                    {formatTime(item.created_at)}
                  </p>
                </div>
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
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-foreground-muted">No active tasks</p>
              <p className="text-sm text-foreground-muted">
                All tasks are complete
              </p>
            </div>
          )}
        </div>

        {/* Recent Tasks */}
        {(completedQueue.length > 0 || failedQueue.length > 0) && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Recent Tasks</h2>

            <div className="space-y-3">
              {[...completedQueue, ...failedQueue].slice(0, 10).map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-lg border border-border bg-surface/50 flex items-center justify-between"
                >
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {item.task_type}
                    </h3>
                    <p className="text-sm text-foreground-muted">
                      {formatDate(item.created_at)} at {formatTime(item.created_at)}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      item.status === "completed"
                        ? "bg-success/20 text-success"
                        : "bg-destructive/20 text-destructive"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
