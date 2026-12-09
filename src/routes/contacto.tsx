import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contacto")({
  head: () => pageHead({ title: "Contacto", description: "Información para comunicar errores y sugerencias editoriales sobre Hogar Eficiente.", path: "/contacto" }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <nav aria-label="Ruta de navegación" className="text-sm text-muted-foreground"><Link to="/" className="hover:text-primary">Inicio</Link> / <span aria-current="page">Contacto</span></nav>
      <header className="mt-8"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">Estamos aquí para mejorar</p><h1 className="mt-3 text-4xl font-extrabold text-primary sm:text-5xl">Contacto</h1><p className="mt-5 text-lg text-muted-foreground">Hogar Eficiente es un proyecto editorial. Este canal se destinará a comunicar errores, enlaces rotos y sugerencias sobre los contenidos.</p></header>
      <div className="prose-article mt-8"><h2>Contacto editorial</h2><p>Cuando esté habilitado, publicaremos aquí un medio de contacto específico para cuestiones relacionadas con la web y sus contenidos. No utilizaremos un correo personal como canal público.</p><p><strong>Canal de contacto:</strong> <strong>[PENDIENTE DE CONFIGURAR]</strong>.</p><p>Hogar Eficiente no ofrece asesoramiento individualizado ni garantiza respuestas a consultas particulares sobre instalaciones, facturas o viviendas. Para cuestiones técnicas o de seguridad, acude a profesionales habilitados.</p><p>Mientras tanto, puedes consultar el propósito y los criterios editoriales en <Link to="/sobre-nosotros">Sobre nosotros</Link>.</p></div>
    </article>
  );
}
