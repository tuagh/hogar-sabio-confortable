import { Link } from "@tanstack/react-router";
import type { Article } from "@/content/types";
import { getCategory } from "@/content/site";
import { formatDate, readingTime } from "@/content/articles";
import { ArticleImage } from "./ArticleImage";

export function ArticleCard({ article, headingLevel = "h3" }: { article: Article; headingLevel?: "h2" | "h3" }) {
  const cat = getCategory(article.category);
  const H = headingLevel;
  return (
    <article className="group flex flex-col">
      <Link to="/articulos/$slug" params={{ slug: article.slug }} tabIndex={-1} aria-hidden="true" className="block overflow-hidden rounded-md">
        <ArticleImage article={article} className="aspect-[16/10] transition-transform duration-500 group-hover:scale-[1.03]" />
      </Link>
      <div className="mt-4 flex flex-1 flex-col">
        {cat && (
          <Link to="/categoria/$slug" params={{ slug: cat.slug }} className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary hover:text-primary">
            {cat.name}
          </Link>
        )}
        <H className="mt-2 text-xl font-bold leading-snug text-foreground">
          <Link to="/articulos/$slug" params={{ slug: article.slug }} className="hover:text-primary hover:underline decoration-secondary underline-offset-4">
            {article.title}
          </Link>
        </H>
        <p className="mt-2 line-clamp-3 text-muted-foreground">{article.standfirst}</p>
        <p className="mt-auto pt-3 text-sm text-muted-foreground">
          <time dateTime={article.published}>{formatDate(article.published)}</time> · {readingTime(article)} min de lectura
        </p>
      </div>
    </article>
  );
}
