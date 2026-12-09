import { Link } from "@tanstack/react-router";
import { CATEGORIES, SITE } from "@/content/site";
import { LogoMark } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <LogoMark className="h-9 w-9" />
            <p className="font-display text-xl font-bold">{SITE.name}</p>
          </div>
          <p className="mt-4 max-w-md text-primary-foreground/80">{SITE.description}</p>
          <p className="mt-4 max-w-md text-sm text-primary-foreground/65">
            Contenido divulgativo. No sustituye el asesoramiento de un profesional cualificado para tu caso concreto.
          </p>
        </div>
        <nav aria-label="Categorías del pie">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-secondary">Temas</p>
          <ul className="mt-4 space-y-2">
            {CATEGORIES.map((c) => (
              <li key={c.slug}><Link to="/categoria/$slug" params={{ slug: c.slug }} className="text-primary-foreground/85 hover:underline">{c.name}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Información del sitio">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-secondary">El sitio</p>
          <ul className="mt-4 space-y-2">
            <li><Link to="/sobre-nosotros" className="text-primary-foreground/85 hover:underline">Sobre nosotros</Link></li>
            <li><Link to="/contacto" className="text-primary-foreground/85 hover:underline">Contacto</Link></li>
            <li><Link to="/creditos-imagenes" className="text-primary-foreground/85 hover:underline">Créditos de imágenes</Link></li>
            <li><Link to="/aviso-legal" className="text-primary-foreground/85 hover:underline">Aviso legal</Link></li>
            <li><Link to="/privacidad" className="text-primary-foreground/85 hover:underline">Política de privacidad</Link></li>
            <li><Link to="/cookies" className="text-primary-foreground/85 hover:underline">Política de cookies</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-primary-foreground/15">
        <p className="mx-auto max-w-7xl px-4 py-5 text-sm text-primary-foreground/70 sm:px-6">
          © {new Date().getFullYear()} {SITE.name}. {SITE.tagline}
        </p>
      </div>
    </footer>
  );
}
