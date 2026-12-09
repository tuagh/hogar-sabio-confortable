import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contacto")({
  head: () => pageHead({ title: "Contacto", description: "Información para enviar sugerencias y comunicar errores sobre los contenidos de Hogar Eficiente.", path: "/contacto" }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <nav aria-label="Ruta de navegación" className="text-sm text-muted-foreground"><Link to="/" className="hover:text-primary">Inicio</Link> / <span aria-current="page">Contacto</span></nav>
      <header className="mt-8"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">Estamos aquí para mejorar</p><h1 className="mt-3 text-4xl font-extrabold text-primary sm:text-5xl">Contacto</h1><p className="mt-5 text-lg text-muted-foreground">¿Has encontrado un error, quieres sugerir un tema o tienes alguna observación sobre Hogar Eficiente?</p></header>
      <div className="prose-article mt-8"><h2>Comentarios y correcciones</h2><p>Nos interesa especialmente recibir avisos sobre datos que hayan quedado desactualizados, enlaces que no funcionen o explicaciones que puedan ser más claras.</p><p><strong>Nota:</strong> el canal de correo y el formulario de contacto todavía no están configurados. No introduzcas datos personales en esta página. Añadiremos un medio de contacto verificable cuando esté disponible.</p><p>Mientras tanto, puedes consultar el propósito y los criterios editoriales en <Link to="/sobre-nosotros">Sobre nosotros</Link>.</p></div>
    </article>
  );
}
