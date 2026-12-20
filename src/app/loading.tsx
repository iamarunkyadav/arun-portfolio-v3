export default function Loading() {
  return (
    <div
      data-room="product"
      className="min-h-[100dvh] bg-canvas text-ink"
      aria-busy="true"
      aria-label="Loading portfolio"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 pt-24 md:px-12 lg:px-20">
        <div className="h-14 w-3/4 max-w-[680px] animate-pulse rounded-[2px] bg-surface" />
        <div className="mt-5 h-6 w-2/3 max-w-[520px] animate-pulse rounded-[2px] bg-surface" />
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.95fr)_minmax(0,1fr)]">
          <div className="aspect-[16/10] w-full animate-pulse rounded-[2px] bg-surface md:h-[480px]" />
          <div className="aspect-[4/5] w-full animate-pulse rounded-[2px] bg-surface md:h-[480px]" />
        </div>
      </div>
    </div>
  );
}
