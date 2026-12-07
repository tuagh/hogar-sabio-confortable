/** Interfaz del boletín. Sin servicio de envío conectado: el botón permanece desactivado. */
export function Newsletter() {
  return (
    <section aria-labelledby="boletin-titulo" className="rounded-lg bg-accent px-6 py-10 sm:px-10">
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">Boletín</p>
          <h2 id="boletin-titulo" className="mt-2 text-3xl font-bold text-primary">Una guía práctica al mes</h2>
          <p className="mt-3 text-accent-foreground/85">
            Consejos de temporada para tu casa, sin spam y sin promesas exageradas.
          </p>
        </div>
        <form onSubmit={(e) => e.preventDefault()} aria-describedby="boletin-aviso">
          <label htmlFor="email-boletin" className="text-sm font-medium">Correo electrónico</label>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <input id="email-boletin" type="email" autoComplete="email" placeholder="nombre@ejemplo.es" className="min-w-0 flex-1 rounded-md border border-input bg-card px-4 py-3" />
            <button type="submit" disabled className="cursor-not-allowed rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground opacity-60">
              Próximamente
            </button>
          </div>
          <p id="boletin-aviso" className="mt-3 text-sm text-muted-foreground">
            La suscripción todavía no está activa: aún no hay un servicio de envío conectado y no se guarda ningún dato.
          </p>
        </form>
      </div>
    </section>
  );
}
