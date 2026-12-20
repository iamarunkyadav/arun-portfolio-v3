"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Check, Copy, ExternalLink, RotateCcw } from "lucide-react";
import { GrainOverlay } from "./GrainOverlay";
import { LabCadPreview } from "./LabCadPreview";
import { ProjectDrawer } from "./ProjectDrawer";
import { ROOM_CONFIGS, ROOM_ORDER } from "@/lib/rooms";
import type { ProjectItem, RoomCmsPayload } from "@/lib/types";

interface RoomShellProps {
  data: RoomCmsPayload;
}

const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "iamarunkyadav@gmail.com";

export function RoomShell({ data }: RoomShellProps) {
  const cfg = ROOM_CONFIGS[data.room];
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [sortMode, setSortMode] = useState<"rank" | "value">("rank");
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [copied, setCopied] = useState(false);

  const visibleItems = useMemo(() => {
    const base = onlyFeatured ? data.items.filter((i) => i.featured) : data.items;
    const copy = [...base];
    if (sortMode === "value") {
      copy.sort((a, b) => {
        const av = a.valueScore ?? -1;
        const bv = b.valueScore ?? -1;
        if (bv !== av) return bv - av;
        return a.rank - b.rank;
      });
    } else {
      copy.sort((a, b) => a.rank - b.rank);
    }
    return copy;
  }, [data.items, onlyFeatured, sortMode]);

  const featuredItems = useMemo(
    () => data.items.filter((i) => i.featured).slice(0, data.room === "visual" ? 6 : 4),
    [data.items, data.room]
  );

  const indexItems = useMemo(() => {
    const leadIds = new Set(featuredItems.map((i) => i.id));
    if (onlyFeatured || sortMode === "value") return visibleItems;
    const rest = visibleItems.filter((i) => !leadIds.has(i.id));
    return rest.length > 0 ? rest : visibleItems;
  }, [featuredItems, onlyFeatured, sortMode, visibleItems]);

  const selectedIndex = selectedId
    ? data.items.findIndex((i) => i.id === selectedId)
    : -1;
  const selectedItem: ProjectItem | null =
    selectedIndex >= 0 ? data.items[selectedIndex] : null;

  const handleNext = () => {
    if (data.items.length === 0) return;
    const nextIdx = selectedIndex >= 0 ? (selectedIndex + 1) % data.items.length : 0;
    setSelectedId(data.items[nextIdx].id);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const renderPlate = (
    item: ProjectItem,
    aspectClass: string,
    extraClass = ""
  ) => (
    <button
      key={item.id}
      type="button"
      onClick={() => setSelectedId(item.id)}
      className={`plate-trigger group flex w-full flex-col text-left ${extraClass}`}
    >
      <div className={`plate-frame relative w-full ${aspectClass} flex items-center justify-center`}>
        {item.image ? (
          <img
            src={item.image}
            alt={`${item.title} - ${item.roleScope}`}
            className="plate-image h-full w-full object-cover"
          />
        ) : (
          <div className="px-6 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink">
              {item.title}
            </p>
            <p className="mx-auto mt-2 max-w-[32ch] font-mono text-[11px] text-muted">
              {item.roleScope}
            </p>
          </div>
        )}
      </div>
      {/* Strict 3-slot editorial metadata strip */}
      <div className="mt-3.5 flex w-full items-baseline justify-between gap-4">
        <span className="plate-title-text min-w-0 truncate text-[16px] font-medium leading-[22px] text-ink">
          {item.title}
        </span>
        <span className="tabular-nums shrink-0 font-mono text-[11px] text-muted">
          {item.yearScale}
        </span>
      </div>
      <p className="mt-1 line-clamp-1 text-[13px] leading-[19px] text-muted">
        {item.roleScope}
      </p>
    </button>
  );

  return (
    <div
      data-room={data.room}
      className="min-h-[100dvh] bg-canvas text-ink pb-24 md:pb-0"
    >
      <GrainOverlay {...cfg.grain} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[2px] focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-accent-ink"
      >
        Skip to content
      </a>

      {/* Top Navigation with prominent 3-room switcher */}
      <header className="sticky top-0 z-30 border-b border-rule bg-canvas/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between gap-4 px-5 md:px-12 lg:px-20">
          <Link
            href={`/${data.room}`}
            className="shrink-0 text-[15px] font-semibold tracking-tight text-ink"
          >
            Arun Kumar Yadav
          </Link>

          <nav
            aria-label="Portfolio rooms"
            className="hidden items-center gap-2 md:flex"
          >
            {ROOM_ORDER.map((rk) => {
              const r = ROOM_CONFIGS[rk];
              const isActive = rk === data.room;
              return (
                <Link
                  key={rk}
                  href={`/${rk}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative flex min-h-[44px] items-center px-4 text-[13px] transition-colors ${
                    isActive
                      ? "font-semibold text-ink"
                      : "font-normal text-muted hover:text-ink"
                  }`}
                >
                  <span>{r.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-[6px] left-4 right-4 h-[2px] bg-accent"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <a
            href={cfg.navCtaHref}
            className="press-feedback hidden shrink-0 items-center gap-1.5 text-[13px] font-medium text-ink hover:text-accent md:inline-flex"
          >
            <span>{cfg.navCtaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>

          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted md:hidden">
            {cfg.label}
          </span>
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto w-full max-w-[1440px] px-5 pt-12 md:px-12 md:pt-16 lg:px-20"
      >
        {/* Hero */}
        <section className="max-w-[980px]">
          <h1 className="text-[38px] font-medium leading-[1.06] tracking-[-0.025em] text-ink sm:text-[50px] lg:text-[60px] [text-wrap:balance]">
            {cfg.heroTitle}
          </h1>
          <p className="mt-5 max-w-[64ch] text-[16px] leading-[1.58] text-muted md:text-[18px] [text-wrap:pretty]">
            {cfg.heroSubtitle}
          </p>
          {cfg.heroHint && (
            <p className="mt-4 font-mono text-[12px] text-muted">
              {cfg.heroHint}
            </p>
          )}
        </section>

        {/* Room-specific asymmetric plate layout */}
        <section
          aria-label="Featured work"
          className="mt-12 md:mt-14"
        >
          {data.room === "product" && (
            <div className="space-y-12">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.95fr)_minmax(0,1fr)]">
                {featuredItems[0] && renderPlate(featuredItems[0], "aspect-[16/10] md:h-[480px]")}
                {featuredItems[1] && renderPlate(featuredItems[1], "aspect-[4/5] md:h-[480px]")}
              </div>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
                {featuredItems[2] && renderPlate(featuredItems[2], "aspect-square md:h-[440px]")}
                {featuredItems[3] && renderPlate(featuredItems[3], "aspect-[16/10] md:h-[440px]")}
              </div>
            </div>
          )}

          {data.room === "visual" && (
            <div className="space-y-12">
              {featuredItems[0] && renderPlate(featuredItems[0], "aspect-[16/9] md:h-[540px]")}
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {featuredItems[1] && renderPlate(featuredItems[1], "aspect-[4/3] md:h-[420px]")}
                {featuredItems[2] && renderPlate(featuredItems[2], "aspect-[4/3] md:h-[420px]")}
              </div>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {data.items.slice(3, 6).map((item) =>
                  renderPlate(item, "aspect-[5/4] md:h-[300px]")
                )}
              </div>
            </div>
          )}

          {data.room === "lab" && (
            <div className="space-y-12">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.58fr)_minmax(0,1fr)]">
                {featuredItems[0] && renderPlate(featuredItems[0], "aspect-[16/10] md:h-[440px]")}
                {featuredItems[1] && renderPlate(featuredItems[1], "aspect-square md:h-[440px]")}
              </div>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.38fr)]">
                {featuredItems[2] && renderPlate(featuredItems[2], "aspect-[5/4] md:h-[400px]")}
                {featuredItems[3] && renderPlate(featuredItems[3], "aspect-[16/10] md:h-[400px]")}
              </div>
              <LabCadPreview />
            </div>
          )}
        </section>

        {/* Archive / Experiment Index with Rank vs Value Score sorting */}
        <section
          id="experiment-log"
          aria-label={cfg.indexHeading}
          className="mt-16 md:mt-24"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-3">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
              {cfg.indexHeading}
            </h2>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setOnlyFeatured((prev) => !prev)}
                className={`press-feedback min-h-[36px] rounded-[2px] border px-3 ${
                  onlyFeatured
                    ? "border-accent bg-accent text-accent-ink"
                    : "border-rule bg-surface text-muted hover:text-ink"
                }`}
              >
                {onlyFeatured ? "Featured Only" : "All Live"}
              </button>
              <button
                type="button"
                onClick={() =>
                  setSortMode((prev) => (prev === "rank" ? "value" : "rank"))
                }
                className="press-feedback min-h-[36px] rounded-[2px] border border-rule bg-surface px-3 text-ink hover:border-accent"
              >
                Sort: {sortMode === "rank" ? "Curated Rank" : "Value Score"}
              </button>
            </div>
          </div>

          {indexItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-[2px] border border-rule bg-surface px-6 py-12 text-center mt-4">
              <p className="text-sm text-ink">No projects match this filter.</p>
              <button
                type="button"
                onClick={() => {
                  setOnlyFeatured(false);
                  setSortMode("rank");
                }}
                className="press-feedback mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-accent px-4 font-mono text-xs text-accent-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset view</span>
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-rule border-b border-rule">
              {indexItems.map((item) => (
                <li key={`row-${item.id}`}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className="group grid w-full grid-cols-1 gap-1.5 py-5 text-left transition-colors hover:bg-surface/60 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.5fr)_minmax(0,0.6fr)_minmax(0,0.5fr)] md:items-baseline md:gap-4 md:px-2"
                  >
                    <span className="flex items-center gap-2.5 text-[14px] font-medium text-ink group-hover:text-accent">
                      {data.room === "lab" && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                      )}
                      <span className="truncate">{item.title}</span>
                    </span>
                    <span className="truncate text-[13px] text-muted">
                      {item.roleScope}
                    </span>
                    <span className="tabular-nums font-mono text-[11px] text-muted md:text-right">
                      {item.valueScore !== null ? `Score ${item.valueScore}` : item.status}
                    </span>
                    <span className="tabular-nums font-mono text-[11px] text-muted md:text-right">
                      {item.yearScale}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {data.room === "lab" && (
            <p className="mt-6 font-mono text-[12px] text-muted">
              Note: Heavy WebGL stays inside individual lab specimens, never on the main portfolio shell.
            </p>
          )}
        </section>

        {/* Product About Strip */}
        {data.room === "product" && (
          <section className="mt-16 grid grid-cols-1 gap-6 border-t border-rule pt-10 md:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)] md:items-start">
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                ABOUT
              </h2>
              <p className="mt-3 max-w-[68ch] text-[16px] leading-[1.6] text-ink">
                Multidisciplinary designer trained in Fine Arts (GCA Chandigarh) and Toy &amp; Game Design (NID Gandhinagar). National winner, Doodle 4 Google India 2012. Open to remote senior product and AI design roles.
              </p>
            </div>
            <div className="md:pt-7 md:text-right">
              <a
                href={cfg.navCtaHref}
                className="press-feedback inline-flex min-h-[44px] items-center gap-2 font-mono text-[12px] font-medium text-accent hover:underline"
              >
                <span>Download Resume PDF</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </section>
        )}

        {/* Visual Google Photos 89-item Archive Bar */}
        {data.room === "visual" && (
          <div className="mt-12 flex flex-col gap-3 rounded-[2px] border border-rule bg-surface px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] font-medium text-ink">
              Full Visual Archive: 89 selected works (2016 - 2023)
            </p>
            <a
              href={data.archiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press-feedback inline-flex min-h-[44px] shrink-0 items-center gap-2 font-mono text-[12px] text-accent hover:underline"
            >
              <span>Open Google Photos Album</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}

        {/* Cross-room Footer */}
        <footer className="mt-20 border-t border-rule py-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-baseline sm:justify-between">
            <div className="flex flex-wrap items-baseline gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                Also see
              </span>
              {cfg.crossLinks.map((cl, idx) => (
                <span key={cl.room} className="inline-flex items-baseline gap-4">
                  <Link
                    href={`/${cl.room}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink hover:text-accent"
                  >
                    <span>{cl.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  {idx < cfg.crossLinks.length - 1 && (
                    <span className="text-muted" aria-hidden="true">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>
            <span className="font-mono text-[11px] text-muted">
              CMS: {data.source === "sheets" ? "Live Google Sheets" : "Cached Snapshot"}
            </span>
          </div>

          <div className="mt-6 flex flex-col gap-3 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="hover:text-ink"
              >
                {CONTACT_EMAIL}
              </a>
              <span aria-hidden="true">-</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="press-feedback inline-flex min-h-[36px] items-center gap-1.5 text-ink hover:text-accent"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
            <p className="font-mono text-[12px] text-muted">
              Chandigarh, India - Remote worldwide
            </p>
          </div>
        </footer>
      </main>

      {/* Mobile Sticky Thumb-Zone Bottom Bar (48px+ targets) */}
      <nav
        aria-label="Mobile room navigation"
        className="fixed bottom-0 left-0 right-0 z-30 border-t border-rule bg-canvas/95 backdrop-blur-sm md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="grid grid-cols-4">
          {ROOM_ORDER.map((rk) => {
            const isActive = rk === data.room;
            return (
              <Link
                key={`mob-${rk}`}
                href={`/${rk}`}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-[52px] items-center justify-center font-mono text-[11px] ${
                  isActive
                    ? "bg-accent font-medium text-accent-ink"
                    : "text-ink"
                }`}
              >
                {ROOM_CONFIGS[rk].label}
              </Link>
            );
          })}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="flex min-h-[52px] items-center justify-center border-l border-rule font-mono text-[11px] text-ink"
          >
            Email
          </a>
        </div>
      </nav>

      {/* Interactive Case Study Drawer */}
      <ProjectDrawer
        item={selectedItem}
        archiveUrl={data.archiveUrl}
        onClose={() => setSelectedId(null)}
        onNext={handleNext}
      />
    </div>
  );
}
