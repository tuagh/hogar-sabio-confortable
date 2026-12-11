import type { CategorySlug } from "./site";

/**
 * Bloques de contenido de un artículo. En los textos se admiten enlaces internos
 * con la sintaxis [texto](art:slug-del-articulo) o [texto](cat:slug-de-categoria).
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "checklist"; title: string; items: string[] }
  | { type: "note"; tone: "info" | "safety"; title: string; text: string }
  | { type: "image"; src: string; alt: string; caption?: string };

export interface Section {
  id: string;
  heading: string;
  blocks: Block[];
}

export interface Article {
  slug: string;
  title: string;
  /** Meta descripción para buscadores (≈150–160 caracteres). */
  description: string;
  standfirst: string;
  category: CategorySlug;
  /** Otras categorías donde también aparece. */
  alsoIn?: CategorySlug[];
  tags: string[];
  published: string; // AAAA-MM-DD
  updated: string; // AAAA-MM-DD
  image?: { src: string; alt: string };
  sections: Section[];
  related: string[];
}
