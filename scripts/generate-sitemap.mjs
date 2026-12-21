import { readFile, writeFile } from "node:fs/promises";

const siteSource = await readFile("src/content/site.ts", "utf8");
const articlesSource = await readFile("src/content/articles.ts", "utf8");

const baseUrl = siteSource.match(/url:\s*"([^"]+)"/)?.[1];
if (!baseUrl || !/^https:\/\//.test(baseUrl)) {
  throw new Error("No se ha podido determinar una URL HTTPS válida para el sitemap.");
}

const articlesSection = articlesSource.split("export const ARTICLES: Article[] = [")[1]?.split(/\n\];/)[0];
if (!articlesSection) {
  throw new Error("No se ha podido localizar el listado ARTICLES.");
}
const articleSlugs = [...articlesSection.matchAll(/["']?slug["']?:\s*"([^"]+)"/g)].map((match) => match[1]);
if (articleSlugs.length === 0) {
  throw new Error("El sitemap no se generará porque no se han encontrado artículos.");
}

const categoriesSection = siteSource.split("export const CATEGORIES: Category[] = [")[1]?.split(/\n\];/)[0];
if (!categoriesSection) {
  throw new Error("No se ha podido localizar el listado CATEGORIES.");
}
const categorySlugs = [...categoriesSection.matchAll(/["']?slug["']?:\s*"([^"]+)"/g)].map((match) => match[1]);

const fixedPaths = [
  "/",
  "/sobre-nosotros",
  "/contacto",
  "/creditos-imagenes",
  "/aviso-legal",
  "/privacidad",
  "/cookies",
];
const paths = [
  ...fixedPaths,
  ...categorySlugs.map((slug) => `/categoria/${slug}`),
  ...articleSlugs.map((slug) => `/articulos/${slug}`),
];
const uniquePaths = [...new Set(paths)];
const xmlEscape = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...uniquePaths.map((path) => `  <url><loc>${xmlEscape(baseUrl + path)}</loc></url>`),
  "</urlset>",
  "",
].join("\n");

await writeFile("public/sitemap.xml", xml, "utf8");
console.log(`Sitemap generado: ${uniquePaths.length} URL, ${articleSlugs.length} artículos y ${categorySlugs.length} categorías.`);
