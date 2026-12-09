/**
 * Configuración editorial del sitio. Edita aquí nombre, lema y categorías.
 * SITE_URL queda vacío hasta tener dominio propio: mientras tanto, las URL canónicas son relativas.
 */
export const SITE = {
  name: "Hogar Eficiente",
  tagline: "Ahorra energía. Vive mejor.",
  description:
    "Guías prácticas para ahorrar energía, ganar confort en casa y resolver problemas domésticos habituales sin grandes obras.",
  author: "Equipo Hogar Eficiente",
  locale: "es_ES",
  /** Ej.: "https://www.tudominio.es" — rellenar al conectar el dominio. */
  url: "https://hogar-sabio-confortable.gkn7gths7p.workers.dev",
} as const;

export type CategorySlug =
  | "ahorro-energetico"
  | "humedad-y-ventilacion"
  | "aislamiento"
  | "calefaccion-y-climatizacion"
  | "mejoras-del-hogar";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
}

export const CATEGORIES: Category[] = [
  {
    slug: "ahorro-energetico",
    name: "Ahorro energético",
    description:
      "Cómo entender tu consumo eléctrico, detectar lo que más gasta y adoptar hábitos que reducen la factura sin renunciar a la comodidad.",
  },
  {
    slug: "humedad-y-ventilacion",
    name: "Humedad y ventilación",
    description:
      "Condensación, moho y aire cargado: causas habituales, soluciones sencillas y señales de que conviene pedir ayuda profesional.",
  },
  {
    slug: "aislamiento",
    name: "Aislamiento",
    description:
      "Ventanas, puertas y rendijas: mejoras de bajo coste para que el calor y el frío no se escapen, sin necesidad de obras.",
  },
  {
    slug: "calefaccion-y-climatizacion",
    name: "Calefacción y climatización",
    description:
      "Temperaturas de confort, uso del termostato, radiadores y aire acondicionado con criterio y sin derroches.",
  },
  {
    slug: "mejoras-del-hogar",
    name: "Mejoras del hogar",
    description:
      "Pequeños cambios y reparaciones que mejoran el confort diario de la vivienda y que puedes plantearte sin una reforma.",
  },
];

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

/** Construye una URL absoluta si hay dominio configurado; si no, devuelve la ruta relativa. */
export function absoluteUrl(path: string): string {
  return SITE.url ? `${SITE.url}${path}` : path;
}
