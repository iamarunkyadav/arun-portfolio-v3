"use client";

import { useState } from "react";

export function LabCadPreview() {
  const [mode, setMode] = useState<"cel" | "wire">("cel");

  return (
    <div className="mb-12 rounded-[2px] border border-rule bg-surface p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
            Specimen 01 - Isometric Shader Study
          </p>
          <p className="mt-1 text-sm font-medium text-ink">
            Obsidian Vector CAD (Lightweight Vector Preview)
          </p>
        </div>
        <div
          className="flex items-center gap-1 rounded-[2px] border border-rule bg-canvas p-1"
          role="group"
          aria-label="Shader preview mode"
        >
          <button
            type="button"
            onClick={() => setMode("cel")}
            className={`press-feedback min-h-[36px] rounded-[2px] px-3 font-mono text-[11px] ${
              mode === "cel"
                ? "bg-accent text-accent-ink font-medium"
                : "text-muted hover:text-ink"
            }`}
          >
            CEL-SHADED
          </button>
          <button
            type="button"
            onClick={() => setMode("wire")}
            className={`press-feedback min-h-[36px] rounded-[2px] px-3 font-mono text-[11px] ${
              mode === "wire"
                ? "bg-accent text-accent-ink font-medium"
                : "text-muted hover:text-ink"
            }`}
          >
            BLUEPRINT
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="flex h-[220px] items-center justify-center rounded-[2px] border border-rule bg-[#141414]">
          <svg
            viewBox="0 0 280 180"
            className="h-full w-full max-w-[280px]"
            role="img"
            aria-label={
              mode === "cel"
                ? "Isometric cel-shaded cube assembly"
                : "Isometric wireframe cube assembly"
            }
          >
            {/* Base block */}
            <polygon
              points="140,32 204,68 140,104 76,68"
              fill={mode === "cel" ? "#262626" : "none"}
              stroke={mode === "cel" ? "#050505" : "#2dd4a0"}
              strokeWidth={mode === "cel" ? "2" : "1.2"}
            />
            <polygon
              points="76,68 140,104 140,148 76,112"
              fill={mode === "cel" ? "#111111" : "none"}
              stroke={mode === "cel" ? "#050505" : "#2dd4a0"}
              strokeWidth={mode === "cel" ? "2" : "1.2"}
            />
            <polygon
              points="140,104 204,68 204,112 140,148"
              fill={mode === "cel" ? "#1e1e1e" : "none"}
              stroke={mode === "cel" ? "#050505" : "#2dd4a0"}
              strokeWidth={mode === "cel" ? "2" : "1.2"}
            />
            {/* Hard-stepped specular rim */}
            {mode === "cel" && (
              <>
                <polyline
                  points="76,68 140,32 204,68"
                  fill="none"
                  stroke="#ffcba8"
                  strokeWidth="2.5"
                />
                <line
                  x1="140"
                  y1="104"
                  x2="204"
                  y2="68"
                  stroke="#ffe2cc"
                  strokeWidth="1.5"
                />
                <polygon
                  points="140,48 176,68 140,88 104,68"
                  fill="#2dd4a0"
                  fillOpacity="0.18"
                  stroke="#2dd4a0"
                  strokeWidth="1.2"
                />
              </>
            )}
            {mode === "wire" && (
              <>
                <line x1="140" y1="32" x2="140" y2="148" stroke="#2dd4a0" strokeDasharray="3 3" strokeWidth="1" opacity="0.6" />
                <line x1="76" y1="112" x2="204" y2="112" stroke="#2dd4a0" strokeDasharray="3 3" strokeWidth="1" opacity="0.45" />
                <polygon
                  points="140,48 176,68 140,88 104,68"
                  fill="none"
                  stroke="#ffcba8"
                  strokeWidth="1.2"
                />
              </>
            )}
          </svg>
        </div>
        <div className="space-y-3 text-sm text-muted">
          <p className="leading-relaxed">
            Built to keep heavy WebGL inside individual lab specimens instead of
            slowing down the main portfolio shell. Toggle between hard-stepped
            cel bands and pure orthographic wireframe vectors.
          </p>
          <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
            <div className="rounded-[2px] border border-rule bg-canvas px-3 py-2">
              <p className="text-[10px] uppercase text-muted">Canvas</p>
              <p className="mt-0.5 text-ink">#141414</p>
            </div>
            <div className="rounded-[2px] border border-rule bg-canvas px-3 py-2">
              <p className="text-[10px] uppercase text-muted">Rim</p>
              <p className="mt-0.5 text-ink">#FFCBA8</p>
            </div>
            <div className="rounded-[2px] border border-rule bg-canvas px-3 py-2">
              <p className="text-[10px] uppercase text-muted">Accent</p>
              <p className="mt-0.5 text-ink">#2DD4A0</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
