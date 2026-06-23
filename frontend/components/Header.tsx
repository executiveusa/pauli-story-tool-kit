"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <div className="flex items-center gap-2 font-bold text-xl">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
            <span className="text-white text-sm font-bold">ST</span>
          </div>
          <span className="text-foreground">StoryToolkitAI</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className="text-foreground-muted hover:text-foreground transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/projects"
            className="text-foreground-muted hover:text-foreground transition-colors"
          >
            Projects
          </Link>
          <Link
            href="/processing"
            className="text-foreground-muted hover:text-foreground transition-colors"
          >
            Processing
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-surface rounded-lg transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border px-4 py-4 space-y-3">
          <Link
            href="/"
            className="block text-foreground-muted hover:text-foreground transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/projects"
            className="block text-foreground-muted hover:text-foreground transition-colors"
          >
            Projects
          </Link>
          <Link
            href="/processing"
            className="block text-foreground-muted hover:text-foreground transition-colors"
          >
            Processing
          </Link>
        </div>
      )}
    </header>
  );
}
