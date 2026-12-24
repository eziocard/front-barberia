import { formatCompactDate, formatLongDate } from "./homeData";
import type { Service } from "./homeData";

type BookingSummaryProps = {
  compact?: boolean;
  selectedDate: Date;
  selectedTime: string;
  selectedService: Service;
};

export default function BookingSummary({
  compact = false,
  selectedDate,
  selectedTime,
  selectedService,
}: BookingSummaryProps) {
  return (
    <section
      aria-label="Resumen de reserva"
      className={
        compact
          ? "xl:hidden"
          : "hidden h-full rounded-2xl border border-line-subtle bg-bg p-5 lg:flex lg:flex-col"
      }
    >
      <p className="text-[9px] font-semibold tracking-[0.14em] text-muted">
        TU RESERVA
      </p>
      <div className="mt-2 flex items-start justify-between gap-3">
        <div>
          <h4 className="font-display text-[22px] leading-tight text-ink">
            {selectedService.name}
          </h4>
          {!compact && (
            <p className="mt-1 text-[10px] text-muted">
              Servicio · {selectedService.duration}
            </p>
          )}
        </div>
        <p className="pt-1 text-sm font-medium text-copper">
          {selectedService.price}
        </p>
      </div>
      <div
        className={`border-t border-line-subtle ${
          compact ? "mt-2 pt-2" : "mt-4 pt-4"
        }`}
      >
        <p className="text-[11px] text-ink-secondary">
          {compact
            ? `${formatCompactDate(selectedDate)} · ${selectedTime} · con Tony Stark`
            : `${formatLongDate(selectedDate)} · ${selectedTime}`}
        </p>
        {!compact && (
          <p className="mt-2 text-[10px] text-muted">Con Tony Stark</p>
        )}
      </div>
      <button
        className={`flex items-center justify-center rounded-lg bg-accent font-bold text-accent-ink transition hover:brightness-110 ${
          compact
            ? "mt-3 h-12 gap-2 text-sm"
            : "mt-5 min-h-[52px] gap-3 px-3 text-xs"
        }`}
        type="button"
      >
        Confirmar reserva <span aria-hidden="true">→</span>
      </button>
      <p className="mt-2 text-center text-[9px] text-muted">
        {compact
          ? "Sin pago por adelantado · Confirmación inmediata"
          : "Sin pago por adelantado"}
      </p>
    </section>
  );
}
