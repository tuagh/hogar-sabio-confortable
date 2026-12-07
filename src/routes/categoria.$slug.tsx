import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArticleCard } from "@/components/site/ArticleCard";
import { AdSlot } from "@/components/site/AdSlot";
import { articlesInCategory } from "@/content/articles";
import { SITE, getCategory } from "@/content/site";
import { breadcrumbLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/categoria/$slug")({
  validateSearch: (s: Record<string, unknown>): { etiqueta?: string } =>
    typeof s["etiqueta"] === "string" && s["etiqueta"] ? { etiqueta: s["etiqueta"] } : {},
  loader: ({ params }) => {
    if (!getCategory(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ params }) => {
    const c = getCategory(params.slug);
    if (!c) return pageHead({ title: "Categoría no encontrada", description: SITE.description, path: `/categoria/${params.slug}`, noindex: true });
    return pageHead({ title: c.name, description: c.description, path: `/categoria/${c.slug}`, jsonLd: [breadcrumbLd([{ name: "Inicio", path: "/" }, { name: c.name, path: `/categoria/${c.slug}` }])] });
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center"><h1 className="text-3xl font-bold">Categoría no encontrada</h1><Link to="/" className="mt-6 inline-block text-primary underline">Volver a la portada</Link></div>
  ),
  component: CategoryPage,
});

function CategoryPage() {
  const { slug } = Route.useLoaderData();
  const { etiqueta } = Route.useSearch();
  const c = getCategory(slug);
  if (!c) return null;
  const all = articlesInCategory(slug);
  const tags = [...new Set(all.flatMap((a) => a.tags))].sort();
  const list = etiqueta ? all.filter((a) => a.tags.includes(etiqueta)) : all;
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <nav aria-label="Ruta de navegación" className="text-sm text-muted-foreground"><Link to="/" className="hover:text-primary">Inicio</Link> / <span className="text-foreground">{c.name}</span></nav>
      <header className="mt-6 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">Categoría</p>
        <h1 className="mt-2 text-4xl font-extrabold text-primary sm:text-5xl">{c.name}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{c.description}</p>
      </header>
      {tags.length > 0 && (
        <div className="mt-8" role="group" aria-label="Filtrar por etiqueta">
          <ul className="flex flex-wrap gap-2">
            <li><Link to="/categoria/$slug" params={{ slug }} search={{}} aria-current={!etiqueta ? "true" : undefined} className={`rounded-full border px-3 py-1 text-sm ${!etiqueta ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}>Todas</Link></li>
            {tags.map((t) => (
              <li key={t}><Link to="/categoria/$slug" params={{ slug }} search={{ etiqueta: t }} aria-current={etiqueta === t ? "true" : undefined} className={`rounded-full border px-3 py-1 text-sm ${etiqueta === t ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}>{t}</Link></li>
            ))}
          </ul>
        </div>
      )}
      {list.length > 0 ? (
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">{list.map((a) => <ArticleCard key={a.slug} article={a} headingLevel="h2" />)}</div>
      ) : (
        <p className="mt-10 rounded-lg border border-border bg-card p-8 text-muted-foreground">Estamos preparando las primeras guías de esta sección. Mientras tanto, puedes visitar la <Link to="/" className="text-primary underline">portada</Link>.</p>
      )}
      <AdSlot className="mt-14" />
    </div>
  );
}
