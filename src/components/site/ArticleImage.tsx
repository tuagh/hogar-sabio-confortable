import type { Article } from "@/content/types";
import { getCategory } from "@/content/site";
import { LogoMark } from "./Logo";

/** Imagen del artículo o, si no tiene, una portada tipográfica sobria. */
export function ArticleImage({ article, className = "", priority = false }: { article: Article; className?: string; priority?: boolean }) {
  if (article.image) {
    return (
      <img
        src={article.image.src}
        alt={article.image.alt}
        width={1400}
        height={788}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={`block h-auto w-full ${article.slug === "como-elegir-usar-deshumidificador" ? "object-contain bg-muted" : "object-cover"} ${className}`}
      />
    );
  }
  const cat = getCategory(article.category);
  return (
    <div className={`relative flex h-full w-full flex-col justify-between bg-primary p-6 text-primary-foreground ${className}`} role="img" aria-label={`Portada del artículo: ${article.title}`}>
      <LogoMark className="h-8 w-8 opacity-80" />
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-secondary">{cat?.name}</p>
        <p className="mt-2 font-display text-lg font-semibold leading-snug line-clamp-3">{article.title}</p>
      </div>
    </div>
  );
}
