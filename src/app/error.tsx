"use client";

import { RotateCcw } from "lucide-react";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      data-room="product"
      className="flex min-h-[100dvh] flex-col items-center justify-center bg-canvas px-6 text-center text-ink"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
        Archive Unavailable
      </p>
      <h1 className="mt-3 text-2xl font-medium tracking-tight text-ink">
        Could not load this room right now.
      </h1>
      <p className="mt-2 max-w-[44ch] text-sm text-muted">
        The Google Sheets feed may be temporarily unreachable. Try reloading to restore the latest view or cached snapshot.
      </p>
      <button
        type="button"
        onClick={reset}
        className="press-feedback mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-[2px] bg-accent px-5 font-mono text-xs font-medium text-accent-ink"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Try again</span>
      </button>
    </main>
  );
}
