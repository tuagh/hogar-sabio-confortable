import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AdSlot } from "@/components/site/AdSlot";
import { ArticleCard } from "@/components/site/ArticleCard";
import { ArticleImage } from "@/components/site/ArticleImage";
import { RichText } from "@/components/site/RichText";
import { formatDate, getArticle, readingTime } from "@/content/articles";
import type { Block } from "@/content/types";
import { SITE, absoluteUrl, getCategory } from "@/content/site";
import { breadcrumbLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/articulos/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { slug: article.slug };
  },
  head: ({ loaderData, params }) => {
    const a = loaderData ? getArticle(loaderData.slug) : undefined;
    if (!a) return pageHead({ title: "Artículo no encontrado", description: SITE.description, path: `/articulos/${params.slug}`, noindex: true });
    const cat = getCategory(a.category);
    return pageHead({
      title: a.title, description: a.description, path: `/articulos/${a.slug}`, type: "article", image: a.image?.src,
      jsonLd: [
        { "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.description, ...(a.image ? { image: a.image.src } : {}), datePublished: a.published, dateModified: a.updated, inLanguage: "es-ES", author: { "@type": "Organization", name: SITE.author }, publisher: { "@type": "Organization", name: SITE.name }, mainEntityOfPage: absoluteUrl(`/articulos/${a.slug}`) },
        breadcrumbLd([{ name: "Inicio", path: "/" }, { name: cat?.name ?? "", path: `/categoria/${a.category}` }, { name: a.title, path: `/articulos/${a.slug}` }]),
      ],
    });
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Artículo no encontrado</h1>
      <Link to="/" className="mt-6 inline-block text-primary underline">Volver a la portada</Link>
    </div>
  ),
  component: ArticlePage,
});

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case "p": return <p><RichText text={b.text} /></p>;
    case "image": return <figure className="my-8"><img src={b.src} alt={b.alt} loading="lazy" decoding="async" className="w-full rounded-lg object-cover" /><figcaption className="mt-2 text-center text-sm text-muted-foreground">{b.caption}</figcaption></figure>;
    case "ul": return <ul>{b.items.map((i) => <li key={i}><RichText text={i} /></li>)}</ul>;
    case "ol": return <ol>{b.items.map((i) => <li key={i}><RichText text={i} /></li>)}</ol>;
    case "checklist":
      return (
        <div className="my-8 rounded-lg border border-border bg-card p-6">
          <p className="font-display text-lg font-bold text-primary">✓ {b.title}</p>
          <ul className="!list-none !pl-0">
            {b.items.map((i) => (
              <li key={i} className="flex gap-3"><span aria-hidden="true" className="mt-1.5 h-4 w-4 shrink-0 rounded-sm border-2 border-secondary" /><span>{i}</span></li>
            ))}
          </ul>
        </div>
      );
    case "note":
      return (
        <div role="note" className={`my-8 rounded-lg border-l-4 p-5 text-base ${b.tone === "safety" ? "border-warning-foreground bg-warning text-warning-foreground" : "border-secondary bg-accent"}`}>
          <p className="!my-0 font-bold">{b.tone === "safety" ? "⚠ " : ""}{b.title}</p>
          <p className="!mb-0 !mt-2"><RichText text={b.text} /></p>
        </div>
      );
  }
}

function ShareLinks({ title, path }: { title: string; path: string }) {
  const [url, setUrl] = useState(path);
  useEffect(() => setUrl(window.location.origin + path), [path]);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { name: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}` },
    { name: "X", href: `https://twitter.com/intent/tweet?text=${t}&url=${u}` },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { name: "Correo", href: `mailto:?subject=${t}&body=${u}` },
  ];
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-semibold">Compartir:</span>
      {links.map((l) => (
        <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-border px-3 py-1 text-sm hover:border-primary hover:text-primary">
          {l.name}<span className="sr-only"> (se abre en una ventana nueva)</span>
        </a>
      ))}
    </div>
  );
}

function ArticlePage() {
  const { slug } = Route.useLoaderData();
  const a = getArticle(slug);
  if (!a) return null;
  const cat = getCategory(a.category);
  const related = a.related.map(getArticle).filter((x) => x !== undefined);
  const path = `/articulos/${a.slug}`;
  return (
    <article className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <nav aria-label="Ruta de navegación" className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap gap-2">
          <li><Link to="/" className="hover:text-primary">Inicio</Link> /</li>
          {cat && <li><Link to="/categoria/$slug" params={{ slug: cat.slug }} className="hover:text-primary">{cat.name}</Link> /</li>}
          <li aria-current="page" className="text-foreground">{a.title}</li>
        </ol>
      </nav>
      <header className="mx-auto mt-8 max-w-3xl">
        {cat && <Link to="/categoria/$slug" params={{ slug: cat.slug }} className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">{cat.name}</Link>}
        <h1 className="mt-3 text-4xl font-extrabold leading-tight text-primary sm:text-5xl">{a.title}</h1>
        <p className="mt-5 text-xl leading-relaxed text-muted-foreground">{a.standfirst}</p>
        <p className="mt-6 text-sm text-muted-foreground">
          Por <strong className="text-foreground">{SITE.author}</strong> · Publicado el <time dateTime={a.published}>{formatDate(a.published)}</time> · Actualizado el <time dateTime={a.updated}>{formatDate(a.updated)}</time> · {readingTime(a)} min de lectura
        </p>
      </header>
      <div className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-lg"><ArticleImage article={a} priority className="aspect-[16/8]" /></div>

      <div className="mx-auto mt-10 grid max-w-6xl gap-10 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <nav aria-labelledby="indice" className="rounded-lg border border-border bg-card p-5">
            <p id="indice" className="font-display font-bold text-primary">En este artículo</p>
            <ol className="mt-3 space-y-2 text-sm">
              {a.sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="hover:text-primary hover:underline">{s.heading}</a></li>)}
            </ol>
          </nav>
          <AdSlot size="box" className="mt-6 hidden lg:flex" />
        </aside>
        <div className="max-w-3xl">
          <div className="prose-article">
            {a.sections.map((s, i) => (
              <section key={s.id} aria-labelledby={s.id}>
                <h2 id={s.id}>{s.heading}</h2>
                {s.blocks.map((b, j) => <BlockView key={j} b={b} />)}
                {i === 1 && <AdSlot className="my-10" />}
              </section>
            ))}
          </div>
          <div className="mt-12 border-t border-border pt-6"><ShareLinks title={a.title} path={path} /></div>
          <p className="mt-6 text-sm text-muted-foreground">Este contenido es orientativo. Ante dudas sobre instalaciones de gas, electricidad o daños estructurales, consulta a un profesional habilitado.</p>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="relacionados" className="mt-20 border-t border-border pt-12">
          <h2 id="relacionados" className="text-2xl font-bold text-primary">Artículos relacionados</h2>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <ArticleCard key={r.slug} article={r} />)}</div>
        </section>
      )}
    </article>
  );
}
