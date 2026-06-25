"use client";

import Link from "next/link";
import { Project } from "@/lib/api";
import { formatRelativeTime } from "@/lib/utils";

const STATUS_META: Record<string, { label: string; color: string; bg: string }> = {
  active:     { label: "Active",     color: "var(--success)",     bg: "var(--success-dim)" },
  processing: { label: "Processing", color: "var(--primary)",     bg: "var(--primary-dim)" },
  archived:   { label: "Archived",   color: "var(--foreground-muted)", bg: "var(--surface-2)" },
};

interface Props {
  project: Project;
}

export default function ProjectCard({ project }: Props) {
  const meta = STATUS_META[project.status] ?? STATUS_META.archived;
  const initials = project.name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <Link href={`/projects/${project.id}`} className="block group">
      <div
        className="card card-hover h-full flex flex-col p-5 gap-4"
        style={{ minHeight: "10rem" }}
      >
        {/* Header row */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            {/* Avatar */}
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold shrink-0"
              style={{ background: "var(--primary-dim)", color: "var(--primary)" }}
            >
              {initials}
            </div>
            <div className="min-w-0">
              <p
                className="text-sm font-semibold leading-tight truncate transition-colors group-hover:text-[var(--primary)]"
                style={{ color: "var(--foreground)" }}
              >
                {project.name}
              </p>
            </div>
          </div>
          <span
            className="badge shrink-0"
            style={{ color: meta.color, background: meta.bg }}
          >
            {meta.label}
          </span>
        </div>

        {/* Description */}
        <p
          className="text-xs leading-relaxed flex-1 line-clamp-2"
          style={{ color: "var(--foreground-muted)" }}
        >
          {project.description || "No description provided."}
        </p>

        {/* Footer row */}
        <div
          className="flex items-center justify-between pt-3 border-t text-xs"
          style={{ borderColor: "var(--border)", color: "var(--foreground-muted)" }}
        >
          <div className="flex items-center gap-3">
            {project.file_count != null && (
              <span className="flex items-center gap-1">
                <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                {project.file_count}
              </span>
            )}
            {project.transcription_count != null && (
              <span className="flex items-center gap-1">
                <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" d="M9 12h6m-6 4h6M7 8h10M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z" />
                </svg>
                {project.transcription_count}
              </span>
            )}
          </div>
          <span>{formatRelativeTime(project.updated_at)}</span>
        </div>
      </div>
    </Link>
  );
}
