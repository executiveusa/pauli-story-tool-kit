export default function TranscriptionsPage() {
  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-4">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          Transcriptions
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--foreground-muted)" }}>
          Browse and search completed transcriptions across all projects.
        </p>
      </div>
      <div
        className="card flex flex-col items-center justify-center py-20 gap-3"
        style={{ borderStyle: "dashed" }}
      >
        <svg width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" style={{ color: "var(--foreground-subtle)" }}>
          <path strokeLinecap="round" d="M9 12h6m-6 4h6M7 8h10M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z" />
        </svg>
        <p className="text-sm" style={{ color: "var(--foreground-muted)" }}>
          Coming soon — connect your backend to view transcription history.
        </p>
      </div>
    </div>
  );
}
