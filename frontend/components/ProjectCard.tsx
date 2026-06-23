"use client";

import Link from "next/link";
import { Project } from "@/lib/api";
import { formatDate } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const statusColor =
    project.status === "active" ? "bg-success/20 text-success" : "bg-warning/20 text-warning";

  return (
    <Link href={`/projects/${project.id}`}>
      <div className="group h-full p-5 rounded-lg border border-border bg-surface hover:bg-surface-hover hover:border-primary/50 transition-all duration-300 cursor-pointer hover:shadow-lg hover:shadow-primary/10">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
            {project.name}
          </h3>
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor}`}>
            {project.status}
          </span>
        </div>

        <p className="text-sm text-foreground-muted line-clamp-2 mb-4">
          {project.description || "No description provided"}
        </p>

        <div className="text-xs text-foreground-muted space-y-1">
          <p>Created: {formatDate(project.created_at)}</p>
          <p>Updated: {formatDate(project.updated_at)}</p>
        </div>

        <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs">
          <span className="text-foreground-muted">View Details</span>
          <svg
            className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </div>
    </Link>
  );
}
