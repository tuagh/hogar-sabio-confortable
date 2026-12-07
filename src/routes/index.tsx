import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticleCard } from "@/components/site/ArticleCard";
import { ArticleImage } from "@/components/site/ArticleImage";
import { AdSlot } from "@/components/site/AdSlot";
import { Newsletter } from "@/components/site/Newsletter";
import { articlesInCategory, formatDate, readingTime, sortedArticles } from "@/content/articles";
import { CATEGORIES, SITE, getCategory } from "@/content/site";
import { pageHead } from "@/lib/seo";
import salon from "@/assets/hero-salon.webp";

export const Route = createFileRoute("/")({
  head: () => pageHead({ title: SITE.name, description: SITE.description, path: "/" }),
  component: Home,
});

function Home() {
  const all = sortedArticles();
  const featured = all[0];
  const latest = all.slice(1, 7);
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-12 pt-10 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:pt-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">{SITE.tagline}</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] text-primary sm:text-5xl lg:text-6xl">
            Una casa más cómoda y eficiente, sin grandes obras.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Guías claras para entender tu consumo, combatir la humedad, frenar el frío y mejorar tu hogar paso a paso. Sin cifras inventadas ni promesas milagrosas.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/categoria/$slug" params={{ slug: "ahorro-energetico" }} className="rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90">Empieza por el ahorro</Link>
            <Link to="/sobre-nosotros" className="rounded-md border border-primary px-5 py-3 font-semibold text-primary hover:bg-accent">Cómo trabajamos</Link>
          </div>
        </div>
        <img src={salon} alt="Salón luminoso en invierno con radiador bajo la ventana y cortinas de lino" width={1400} height={788} fetchPriority="high" className="aspect-[4/3] w-full rounded-lg object-cover" />
      </section>

      {featured && (
        <section aria-labelledby="destacado" className="border-y border-border bg-card">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 md:items-center">
            <Link to="/articulos/$slug" params={{ slug: featured.slug }} tabIndex={-1} aria-hidden="true" className="block overflow-hidden rounded-md">
              <ArticleImage article={featured} className="aspect-[16/10]" />
            </Link>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">Destacado · {getCategory(featured.category)?.name}</p>
              <h2 id="destacado" className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                <Link to="/articulos/$slug" params={{ slug: featured.slug }} className="hover:text-primary">{featured.title}</Link>
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">{featured.standfirst}</p>
              <p className="mt-4 text-sm text-muted-foreground">{formatDate(featured.published)} · {readingTime(featured)} min de lectura</p>
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="ultimos" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h2 id="ultimos" className="text-2xl font-bold text-primary">Últimos artículos</h2>
        <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6"><AdSlot /></div>

      <section aria-labelledby="temas" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h2 id="temas" className="text-2xl font-bold text-primary">Explora por temas</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => {
            const items = articlesInCategory(c.slug);
            return (
              <div key={c.slug} className="rounded-lg border border-border bg-card p-6">
                <h3 className="text-xl font-bold"><Link to="/categoria/$slug" params={{ slug: c.slug }} className="hover:text-primary">{c.name}</Link></h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.description}</p>
                <ul className="mt-4 space-y-2 border-t border-border pt-4">
                  {items.slice(0, 3).map((a) => (
                    <li key={a.slug}><Link to="/articulos/$slug" params={{ slug: a.slug }} className="font-medium text-primary hover:underline">{a.title}</Link></li>
                  ))}
                  {items.length === 0 && <li className="text-sm text-muted-foreground">Nuevas guías en preparación.</li>}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6"><Newsletter /></div>
    </>
  );
}
