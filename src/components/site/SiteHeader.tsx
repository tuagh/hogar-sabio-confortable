import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Menu, Search, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { CATEGORIES, SITE } from "@/content/site";
import { LogoMark } from "./Logo";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const onSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = String(new FormData(e.currentTarget).get("q") ?? "").trim();
    void navigate({ to: "/buscar", search: { q } });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:rounded focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground">
        Saltar al contenido
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label={`${SITE.name}, ir a la portada`}>
          <LogoMark className="h-9 w-9 shrink-0" />
          <span className="min-w-0">
            <span className="block truncate font-display text-xl font-bold tracking-tight text-primary">{SITE.name}</span>
            <span className="hidden text-xs text-muted-foreground sm:block">{SITE.tagline}</span>
          </span>
        </Link>
        <div className="flex shrink-0 items-center gap-2">
          <form role="search" onSubmit={onSearch} className="hidden items-center md:flex">
            <label htmlFor="q-header" className="sr-only">Buscar artículos</label>
            <input id="q-header" name="q" type="search" placeholder="Buscar artículos…" className="w-52 rounded-l-md border border-input bg-card px-3 py-2 text-sm focus:outline-2 focus:outline-ring" />
            <button type="submit" className="min-h-11 min-w-11 rounded-r-md border border-l-0 border-input bg-primary px-3 py-2 text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" aria-label="Buscar">
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
          <Link to="/buscar" search={{ q: "" }} className="flex min-h-11 min-w-11 items-center justify-center rounded-md p-2 text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:hidden" aria-label="Buscar artículos">
            <Search className="h-5 w-5" aria-hidden="true" />
          </Link>
          <button type="button" className="flex min-h-11 min-w-11 items-center justify-center rounded-md p-2 text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:hidden" aria-expanded={open} aria-controls="menu-movil" onClick={() => setOpen((o) => !o)}>
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
          </button>
        </div>
      </div>
      <nav aria-label="Categorías" className="hidden border-t border-border lg:block">
        <ul className="mx-auto flex max-w-7xl gap-8 px-6 py-3 text-sm font-medium">
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link to="/categoria/$slug" params={{ slug: c.slug }} className="text-foreground/80 hover:text-primary" activeProps={{ className: "text-primary underline decoration-secondary decoration-2 underline-offset-8" }}>
                {c.name}
              </Link>
            </li>
          ))}
          <li className="ml-auto">
            <Link to="/sobre-nosotros" className="text-foreground/80 hover:text-primary">Sobre nosotros</Link>
          </li>
        </ul>
      </nav>
      {open && (
        <nav id="menu-movil" aria-label="Menú principal" className="border-t border-border bg-background lg:hidden">
          <ul className="mx-auto max-w-7xl px-4 py-2 sm:px-6">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link to="/categoria/$slug" params={{ slug: c.slug }} className="block border-b border-border py-3 font-medium">{c.name}</Link>
              </li>
            ))}
            <li><Link to="/sobre-nosotros" className="block border-b border-border py-3">Sobre nosotros</Link></li>
            <li><Link to="/contacto" className="block py-3">Contacto</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
