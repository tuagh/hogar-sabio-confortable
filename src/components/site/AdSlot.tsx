/**
 * Hueco reservado para publicidad futura (p. ej. Google AdSense tras su aprobación).
 * No muestra anuncios: solo reserva espacio para evitar saltos de maquetación.
 */
export function AdSlot({ size = "banner", className = "" }: { size?: "banner" | "box"; className?: string }) {
  return (
    <aside
      aria-label="Espacio publicitario"
      data-ad-slot={size}
      className={`flex items-center justify-center rounded-md border border-dashed border-border bg-muted/50 text-xs uppercase tracking-[0.18em] text-muted-foreground ${size === "banner" ? "min-h-[100px]" : "min-h-[250px]"} ${className}`}
    >
      Espacio publicitario
    </aside>
  );
}
