"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const NAV = [
  { label: "Dashboard", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Processing", href: "/processing" },
  { label: "Transcriptions", href: "/transcriptions" },
  { label: "Settings", href: "/settings" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header
      className="md:hidden sticky top-0 z-40 flex items-center justify-between px-4 h-14"
      style={{
        background: "var(--surface)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
          style={{ background: "var(--primary)", color: "var(--background)" }}
        >
          ST
        </div>
        <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
          StoryToolkitAI
        </span>
      </div>

      {/* Hamburger */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="p-2 rounded-lg"
        style={{ color: "var(--foreground-muted)" }}
        aria-label="Toggle menu"
      >
        {open ? (
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Mobile drawer */}
      {open && (
        <nav
          className="absolute top-14 left-0 right-0 z-50 flex flex-col gap-1 p-3"
          style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)" }}
        >
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
                style={{
                  background: active ? "var(--primary-dim)" : "transparent",
                  color: active ? "var(--primary)" : "var(--foreground-muted)",
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
