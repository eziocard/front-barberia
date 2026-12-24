import AvailabilityBadge from "./AvailabilityBadge";

export default function Hero() {
  return (
    <section
      aria-labelledby="home-title"
      className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-6 pb-12 pt-7 sm:px-10 sm:pt-10 md:grid-cols-2 md:items-center md:gap-8 lg:pb-10 lg:pt-8 xl:px-0"
      id="barberia"
    >
      <div className="flex flex-col items-start">
        <AvailabilityBadge />
        <h1
          className="mt-5 max-w-[540px] font-display text-[42px] leading-[0.99] tracking-[-0.045em] text-ink sm:text-[52px] lg:text-[58px]"
          id="home-title"
        >
          Tu próximo
          <br />
          mejor corte.
        </h1>
        <p className="mt-5 max-w-[430px] text-sm leading-6 text-muted sm:mt-7 sm:text-[15px]">
          Un buen corte cambia el día. Elige tu servicio del menú y reserva en
          segundos.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4 sm:mt-7">
          <a
            className="inline-flex h-12 items-center justify-center gap-3 rounded-lg bg-accent px-6 text-xs font-bold text-accent-ink transition hover:brightness-110 sm:h-14 sm:px-8 sm:text-sm"
            href="#reserva"
          >
            Reservar una cita <span aria-hidden="true">→</span>
          </a>
          <a
            className="text-[10px] font-semibold tracking-[0.04em] text-ink-secondary transition hover:text-accent"
            href="#servicios"
          >
            VER MENÚ COMPLETO <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <figure className="relative hidden aspect-[1.75] overflow-hidden rounded-2xl border border-line-subtle md:block">
        <img
          alt="Barbero trabajando un corte fade"
          className="absolute inset-0 size-full object-cover"
          src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1400&q=85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg/95 via-bg/10 to-transparent" />
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-6 sm:p-8">
          <div>
            <p className="text-[9px] font-semibold tracking-[0.16em] text-accent">
              SERVICIO DESTACADO
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight text-ink">
              Fade moderno
            </h2>
            <p className="mt-1 text-[11px] text-ink-secondary">
              30 min · $18.000 · Precisión y textura
            </p>
          </div>
          <span className="mb-1 hidden rounded-full border border-white/20 bg-bg/50 px-3 py-1.5 text-[10px] text-ink-secondary sm:inline-flex">
            Corte favorito
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
