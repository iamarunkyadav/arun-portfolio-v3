"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, ExternalLink, X } from "lucide-react";
import type { ProjectItem } from "@/lib/types";

interface ProjectDrawerProps {
  item: ProjectItem | null;
  archiveUrl: string;
  onClose: () => void;
  onNext: () => void;
}

export function ProjectDrawer({
  item,
  archiveUrl,
  onClose,
  onNext,
}: ProjectDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!item) return;

    triggerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onNext();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
      triggerRef.current?.focus();
    };
  }, [item, onClose, onNext]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end drawer-backdrop-enter"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.56)" }}
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-project-title"
        aria-describedby="drawer-project-role"
        className="drawer-panel-enter relative flex h-[100dvh] w-full max-w-[1080px] flex-col overflow-hidden bg-canvas text-ink border-l border-rule"
        style={{ overscrollBehavior: "contain" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar with explicit 72x44 close button */}
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-rule px-5 py-3 md:px-8">
          <div className="min-w-0">
            <h2
              id="drawer-project-title"
              className="truncate text-lg font-medium tracking-tight text-ink md:text-xl"
            >
              {item.title}
            </h2>
            <p
              id="drawer-project-role"
              className="truncate font-mono text-[11px] uppercase tracking-[0.06em] text-muted"
            >
              {item.status} - {item.yearScale}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="press-feedback flex h-[44px] w-[72px] shrink-0 items-center justify-center gap-1.5 rounded-[2px] border border-rule bg-surface font-mono text-[11px] text-ink hover:border-accent"
          >
            <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Esc</span>
          </button>
        </header>

        {/* Single-axis vertical scroll */}
        <div className="flex-1 overflow-y-auto px-5 py-6 md:px-8">
          {/* 4-tile metadata strip */}
          <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="rounded-[2px] border border-rule bg-surface px-3.5 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                Client
              </p>
              <p className="mt-0.5 text-sm font-medium text-ink">
                {item.clientLabel}
              </p>
            </div>
            <div className="rounded-[2px] border border-rule bg-surface px-3.5 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                Year
              </p>
              <p className="tabular-nums mt-0.5 font-mono text-sm font-medium text-ink">
                {item.yearScale || "Ongoing"}
              </p>
            </div>
            <div className="rounded-[2px] border border-rule bg-surface px-3.5 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                Status
              </p>
              <p className="mt-0.5 text-sm font-medium text-ink">
                {item.status}
              </p>
            </div>
            <div className="rounded-[2px] border border-rule bg-surface px-3.5 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                Value Score
              </p>
              <p className="tabular-nums mt-0.5 font-mono text-sm font-medium text-ink">
                {item.valueScore !== null ? `${item.valueScore} / 100` : "-"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
            {/* Visual plate */}
            <div className="plate-frame aspect-[16/10] w-full flex items-center justify-center">
              {item.image ? (
                <img
                  src={item.image}
                  alt={`${item.title} project visual`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="px-6 text-center">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink">
                    {item.title}
                  </p>
                  <p className="mt-2 max-w-[34ch] font-mono text-[11px] text-muted">
                    {item.roleScope}
                  </p>
                </div>
              )}
            </div>

            {/* 3 strict editorial copy blocks */}
            <div className="flex flex-col gap-3">
              <section className="rounded-[2px] border border-rule bg-surface p-4">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                  Brief (1 - 2 Lines)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  {item.brief || "Context documented in studio archive."}
                </p>
              </section>
              <section className="rounded-[2px] border border-rule bg-surface p-4">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                  Build (2 - 3 Lines)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  {item.build || item.roleScope}
                </p>
              </section>
              <section className="rounded-[2px] border border-rule bg-surface p-4">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                  Result / Outcome
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  {item.result || "Delivered and archived."}
                </p>
              </section>
            </div>
          </div>
        </div>

        {/* Sticky bottom drawer controls */}
        <footer className="flex shrink-0 flex-col gap-3 border-t border-rule bg-canvas px-5 py-4 sm:flex-row sm:items-center md:px-8">
          <a
            href={item.link || archiveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="press-feedback flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-[2px] border border-rule bg-surface px-4 font-mono text-[12px] text-ink hover:border-accent"
          >
            <span>
              {item.link
                ? "Open Project Link / Archive"
                : "Full Visual Archive - Google Photos (89 items)"}
            </span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={onNext}
            className="press-feedback flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-[2px] bg-accent px-4 font-mono text-[12px] font-medium text-accent-ink hover:opacity-90"
          >
            <span>Next Case Study</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>
        </footer>
      </div>
    </div>
  );
}
