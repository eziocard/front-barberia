export default function Footer() {
  return (
    <footer
      className="mx-auto flex max-w-[1280px] flex-col gap-3 border-t border-line-subtle px-6 pb-52 pt-5 text-[9px] sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:pb-52 xl:px-0 xl:pb-5"
      id="contacto"
    >
      <p className="text-muted">Barberia Temuco</p>
      <div className="flex items-center gap-3 text-ink-secondary">
        <a href="#contacto">INSTAGRAM ↗</a>
        <span aria-hidden="true">·</span>
        <a href="#contacto">CONTACTO</a>
      </div>
    </footer>
  );
}
