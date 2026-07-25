export default function Loader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-gradient text-white text-sm font-display font-bold animate-pulseGlow">
          N
        </div>
        <span className="sr-only">Loading…</span>
      </div>
    </div>
  );
}
