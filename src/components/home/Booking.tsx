import { useState } from "react";
import BarberCard from "./BarberCard";
import BookingSummary from "./BookingSummary";
import DateTimePicker from "./DateTimePicker";
import ServicePicker from "./ServicePicker";
import type { Service } from "./homeData";
import { services } from "./homeData";

export default function Booking() {
  const [selectedDate, setSelectedDate] = useState(() => new Date(2027, 5, 18));
  const [selectedTime, setSelectedTime] = useState("10:30");
  const [selectedService, setSelectedService] = useState<Service>(services[0]);

  return (
    <>
      <section
        aria-labelledby="booking-title"
        className="mx-auto max-w-[1280px] px-6 pb-10 sm:px-10 lg:pb-8 xl:px-0"
        id="reserva"
      >
        <div className="mb-5">
          <h2
            className="font-display text-[27px] leading-tight text-ink sm:text-[30px]"
            id="booking-title"
          >
            Reserva tu cita
          </h2>
          <p className="mt-1 text-xs text-muted sm:text-[13px]">
            Elige servicio, fecha y horario. Nosotros nos encargamos del resto.
          </p>
        </div>

        <div className="grid gap-7 rounded-2xl border border-line-subtle bg-surface/80 p-4 sm:p-6 lg:gap-6 lg:p-7 xl:grid-cols-[1fr_1.12fr_.9fr]">
          <ServicePicker
            onServiceChange={setSelectedService}
            selectedService={selectedService}
          />
          <div className="border-t border-line-subtle pt-6 xl:border-l xl:border-t-0 xl:pl-6 xl:pt-0">
            <DateTimePicker
              onDateChange={setSelectedDate}
              onTimeChange={setSelectedTime}
              selectedDate={selectedDate}
              serviceDuration={selectedService.duration}
              selectedTime={selectedTime}
            />
            {/*<BarberCard />*/}
          </div>
          <div className="hidden border-t border-line-subtle pt-6 xl:block xl:border-l xl:border-t-0 xl:pl-6 xl:pt-0">
            <p className="mb-4 hidden text-[9px] font-semibold tracking-[0.16em] text-accent xl:block">
              03 / TU RESERVA
            </p>
            <BookingSummary
              selectedDate={selectedDate}
              selectedService={selectedService}
              selectedTime={selectedTime}
            />
          </div>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line-subtle bg-bg/95 px-6 pb-3 pt-4 backdrop-blur-md xl:hidden">
        <div className="mx-auto max-w-[600px]">
          <BookingSummary
            compact
            selectedDate={selectedDate}
            selectedService={selectedService}
            selectedTime={selectedTime}
          />
        </div>
      </div>
    </>
  );
}
