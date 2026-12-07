import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import type { FormEvent } from "react";
import { ArticleCard } from "@/components/site/ArticleCard";
import { searchArticles } from "@/content/articles";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/buscar")({
  validateSearch: (s: Record<string, unknown>): { q: string } => ({ q: typeof s["q"] === "string" ? s["q"] : "" }),
  head: () => pageHead({ title: "Buscar artículos", description: "Busca entre las guías de Hogar Eficiente sobre ahorro, humedad, aislamiento y calefacción.", path: "/buscar", noindex: true }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const navigate = useNavigate();
  const results = searchArticles(q);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void navigate({ to: "/buscar", search: { q: String(new FormData(e.currentTarget).get("q") ?? "").trim() } });
  };
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-extrabold text-primary">Buscar artículos</h1>
      <form role="search" onSubmit={onSubmit} className="mt-6 flex gap-2">
        <label htmlFor="q-page" className="sr-only">Términos de búsqueda</label>
        <input key={q} id="q-page" name="q" type="search" defaultValue={q} placeholder="Por ejemplo: condensación, termostato…" className="min-w-0 flex-1 rounded-md border border-input bg-card px-4 py-3" />
        <button type="submit" className="rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground">Buscar</button>
      </form>
      <div aria-live="polite" className="mt-8">
        {q && <p className="text-muted-foreground">{results.length === 0 ? `No hay resultados para «${q}».` : `${results.length} resultado${results.length === 1 ? "" : "s"} para «${q}»`}</p>}
        {q && results.length === 0 && <p className="mt-2">Prueba con otras palabras o explora la <Link to="/" className="text-primary underline">portada</Link>.</p>}
        <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">{results.map((a) => <ArticleCard key={a.slug} article={a} headingLevel="h2" />)}</div>
      </div>
    </div>
  );
}
