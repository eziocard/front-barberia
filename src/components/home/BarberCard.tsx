export default function BarberCard() {
  return (
    <section aria-label="Barbero" className="mt-6">
   
      <div className="flex min-h-[58px] items-center gap-3 rounded-xl border border-line-subtle bg-surface-alt px-3">
       
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-ink">Tony Stark</p>
          <p className="truncate text-[9px] text-muted">
            Disponible · especialista en fades
          </p>
        </div>
        <span className="text-[8px] font-semibold text-accent sm:text-[9px]">
          CAMBIAR
        </span>
      </div>
    </section>
  );
}
