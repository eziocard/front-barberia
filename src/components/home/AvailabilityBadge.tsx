export default function AvailabilityBadge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-line-subtle bg-surface px-3 py-2 text-[9px] text-ink-secondary">
      <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
      <span>ABIERTO HOY · 10:00–20:00</span>
    </div>
  );
}
