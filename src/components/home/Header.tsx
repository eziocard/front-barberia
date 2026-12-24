import { Link } from "react-router-dom";
import BrandLockup from "./BrandLockup";

export default function Header() {
  return (
    <header className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between border-b border-line-subtle px-6 sm:h-[88px] sm:px-10 xl:px-0">
      <BrandLockup />

      <nav
        aria-label="Navegación principal"
        className="hidden items-center gap-10 text-[11px] lg:flex"
      >
        <a
          className="border-b border-accent py-3 font-semibold text-ink"
          href="#reserva"
        >
          MENÚ
        </a>
        <a className="text-ink-secondary transition hover:text-ink" href="#barberia">
          LA BARBERÍA
        </a>
        <a className="text-ink-secondary transition hover:text-ink" href="#contacto">
          CONTACTO
        </a>
      </nav>

      <div className="flex items-center gap-2.5">
        <a
          className="hidden rounded-full border border-accent-line bg-accent-soft px-4 py-2 text-[9px] font-medium text-accent sm:inline-flex lg:hidden"
          href="#reserva"
        >
          MI RESERVA
        </a>
        <Link
          className="hidden h-11 items-center justify-center rounded-lg bg-accent px-6 text-xs font-semibold text-accent-ink transition hover:brightness-110 lg:inline-flex"
          to="/login"
        >
          Acceso Administrador
        </Link>
        <span
          aria-hidden="true"
          className="flex size-10 flex-col items-center justify-center gap-1.5 rounded-full border border-line bg-surface lg:hidden"
        >
          <span className="h-px w-4 bg-ink-secondary" />
          <span className="h-px w-4 bg-ink-secondary" />
          <span className="h-px w-4 bg-ink-secondary" />
        </span>
      </div>
    </header>
  );
}
