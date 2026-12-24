import { useState } from "react";
import SectionHeading from "./SectionHeading";
import {
  formatLongDate,
  formatMonth,
  timeSlots,
} from "./homeData";

type DateTimePickerProps = {
  selectedDate: Date;
  selectedTime: string;
  serviceDuration: string;
  onDateChange: (date: Date) => void;
  onTimeChange: (time: string) => void;
};

function getCalendarDays(month: Date) {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstDayOffset = (new Date(year, monthIndex, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cellCount =
    Math.ceil((firstDayOffset + daysInMonth) / 7) * 7;

  return Array.from({ length: cellCount }, (_, index) => {
    const date = new Date(year, monthIndex, index - firstDayOffset + 1);

    return {
      date,
      outsideMonth: date.getMonth() !== monthIndex,
    };
  });
}

function hasAvailability(date: Date) {
  if (date.getFullYear() === 2027 && date.getMonth() === 5) {
    return [2, 4, 9, 12, 16, 18, 22, 25, 28].includes(date.getDate());
  }

  return date.getDay() !== 0;
}

export default function DateTimePicker({
  selectedDate,
  selectedTime,
  serviceDuration,
  onDateChange,
  onTimeChange,
}: DateTimePickerProps) {
  const [visibleMonth, setVisibleMonth] = useState(
    () => new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1),
  );
  const days = getCalendarDays(visibleMonth);

  const handlePreviousMonth = () => {
    setVisibleMonth(
      (month) => new Date(month.getFullYear(), month.getMonth() - 1, 1),
    );
  };

  const handleNextMonth = () => {
    setVisibleMonth(
      (month) => new Date(month.getFullYear(), month.getMonth() + 1, 1),
    );
  };

  return (
    <section aria-label="Fecha y hora">
      <SectionHeading step="02 / FECHA Y HORA" title="Elige día y hora" />
      <div className="flex flex-col gap-5 xl:flex-row xl:gap-5">
        <div className="min-w-0 rounded-xl bg-surface p-3.5 sm:p-4 xl:w-[228px] xl:shrink-0">
          <div className="mb-3 flex items-center justify-between">
            <h4
              aria-live="polite"
              className="text-xs font-semibold text-ink"
            >
              {formatMonth(visibleMonth)}
            </h4>
            <div className="flex gap-1">
              <button
                aria-label="Mes anterior"
                className="flex size-7 items-center justify-center rounded-md bg-surface-alt text-sm text-ink-secondary transition hover:bg-line focus-visible:outline-2 focus-visible:outline-accent"
                onClick={handlePreviousMonth}
                type="button"
              >
                ‹
              </button>
              <button
                aria-label="Mes siguiente"
                className="flex size-7 items-center justify-center rounded-md bg-surface-alt text-sm text-ink-secondary transition hover:bg-line focus-visible:outline-2 focus-visible:outline-accent"
                onClick={handleNextMonth}
                type="button"
              >
                ›
              </button>
            </div>
          </div>
          <div className="grid grid-cols-7 text-center">
            {["L", "M", "M", "J", "V", "S", "D"].map((day, index) => (
              <span
                className="py-1.5 text-[9px] font-medium text-muted"
                key={`${day}-${index}`}
              >
                {day}
              </span>
            ))}
            {days.map(({ date, outsideMonth }) => {
              const isSelected =
                date.toDateString() === selectedDate.toDateString();
              const isAvailable = hasAvailability(date);

              return (
                <button
                  aria-current={isSelected ? "date" : undefined}
                  aria-label={formatLongDate(date)}
                  aria-pressed={isSelected}
                  className={`relative mx-auto flex size-8 items-center justify-center rounded-full text-[10px] transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent sm:size-9 ${
                    outsideMonth
                      ? "pointer-events-none text-[#454a48]"
                      : isSelected
                        ? "bg-accent font-bold text-accent-ink"
                        : "text-ink-secondary hover:bg-surface-alt"
                  }`}
                  disabled={outsideMonth}
                  key={date.toISOString()}
                  onClick={() => onDateChange(date)}
                  type="button"
                >
                  {date.getDate()}
                  {!outsideMonth && isAvailable && (
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0.5 size-1 rounded-full ${
                        isSelected ? "bg-accent-ink" : "bg-accent"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-3 flex items-end justify-between gap-2">
            <div>
              <p className="text-[9px] font-semibold tracking-[0.1em] text-muted">
                HORARIOS DISPONIBLES
              </p>
              <p className="mt-1 text-[10px] text-ink-secondary">
                {formatLongDate(selectedDate)}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-2">
            {timeSlots.map((time, index) => {
              const isUnavailable = index === 4;
              const isSelected = time === selectedTime;

              return (
                <button
                  aria-pressed={isSelected}
                  className={`flex h-10 items-center justify-center rounded-lg text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    isUnavailable
                      ? "cursor-not-allowed bg-bg text-[#565a59]"
                      : isSelected
                        ? "bg-accent text-accent-ink"
                        : "bg-surface-alt text-ink-secondary hover:bg-line"
                  }`}
                  disabled={isUnavailable}
                  key={time}
                  onClick={() => onTimeChange(time)}
                  type="button"
                >
                  {time}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-[9px] text-muted">
            Duración estimada: {serviceDuration}
          </p>
        </div>
      </div>
    </section>
  );
}
