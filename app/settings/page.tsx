export default function SettingsPage() {
  return (
    <div className="p-6 md:p-8 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          Settings
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--foreground-muted)" }}>
          Configure your backend connection and application preferences.
        </p>
      </div>

      {/* Backend config card */}
      <div className="card p-6 space-y-4">
        <h2 className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
          Backend Connection
        </h2>
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-lg"
          style={{ background: "var(--warning-dim)", border: "1px solid var(--warning-dim)" }}
        >
          <div className="w-2 h-2 rounded-full shrink-0 animate-pulse" style={{ background: "var(--warning)" }} />
          <p className="text-xs" style={{ color: "var(--warning)" }}>
            No backend connected. Set <code className="font-mono">NEXT_PUBLIC_API_URL</code> to enable real data.
          </p>
        </div>
        <div className="space-y-2">
          <label className="block text-xs font-medium" style={{ color: "var(--foreground-muted)" }}>
            API URL
          </label>
          <input
            type="text"
            defaultValue="http://localhost:8000"
            className="w-full px-3 py-2 rounded-lg text-sm font-mono outline-none"
            style={{
              background: "var(--background)",
              border: "1px solid var(--border)",
              color: "var(--foreground-muted)",
            }}
            readOnly
          />
          <p className="text-xs" style={{ color: "var(--foreground-subtle)" }}>
            Set via environment variable <code className="font-mono">NEXT_PUBLIC_API_URL</code> in your deployment.
          </p>
        </div>
      </div>

      {/* About card */}
      <div className="card p-6 space-y-3">
        <h2 className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>About</h2>
        <div className="space-y-1.5 text-xs" style={{ color: "var(--foreground-muted)" }}>
          <p>StoryToolkitAI Web Dashboard</p>
          <p>Stack: Next.js 16 · React 19 · Tailwind CSS v4 · FastAPI</p>
          <p style={{ color: "var(--foreground-subtle)" }}>
            Connect your Python backend to enable projects, transcription, and processing queue.
          </p>
        </div>
      </div>
    </div>
  );
}
