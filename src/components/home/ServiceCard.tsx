import type { Service } from "./homeData";

type ServiceCardProps = {
  service: Service;
  selected?: boolean;
  onSelect: () => void;
};

export default function ServiceCard({
  service,
  selected = false,
  onSelect,
}: ServiceCardProps) {
  return (
    <button
      aria-pressed={selected}
      className={`flex min-h-[72px] w-full items-center gap-3 rounded-xl border p-2.5 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        selected
          ? "border-accent-line bg-accent-soft/80"
          : "border-line-subtle bg-surface/70 hover:border-accent-line"
      }`}
      onClick={onSelect}
      type="button"
    >
      <img
        alt={service.imageAlt}
        className="size-[52px] shrink-0 rounded-lg object-cover"
        loading="lazy"
        src={service.image}
      />
      <span
        aria-hidden="true"
        className={`flex size-[18px] shrink-0 items-center justify-center rounded-full border text-[10px] ${
          selected
            ? "border-accent bg-accent text-accent-ink"
            : "border-muted text-transparent"
        }`}
      >
        ✓
      </span>
      <div className="min-w-0 flex-1">
        <h4 className="truncate text-[12px] font-semibold text-ink sm:text-[13px]">
          {service.name}
        </h4>
        <p className="mt-1 truncate text-[9px] leading-3 text-muted">
          {service.description}
        </p>
        <p className="mt-0.5 text-[8px] text-muted">{service.duration}</p>
      </div>
      <p
        className={`shrink-0 text-[12px] font-medium ${
          selected ? "text-copper" : "text-ink-secondary"
        }`}
      >
        {service.price}
      </p>
    </button>
  );
}
