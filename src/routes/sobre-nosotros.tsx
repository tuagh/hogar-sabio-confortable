import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE } from "@/content/site";
import { breadcrumbLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/sobre-nosotros")({
  head: () => pageHead({
    title: "Sobre nosotros",
    description: "Conoce el propósito, los criterios editoriales y la forma de trabajar de Hogar Eficiente.",
    path: "/sobre-nosotros",
    jsonLd: [breadcrumbLd([{ name: "Inicio", path: "/" }, { name: "Sobre nosotros", path: "/sobre-nosotros" }])],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <nav aria-label="Ruta de navegación" className="text-sm text-muted-foreground"><Link to="/" className="hover:text-primary">Inicio</Link> / <span aria-current="page">Sobre nosotros</span></nav>
      <header className="mt-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">Quiénes somos</p>
        <h1 className="mt-3 text-4xl font-extrabold leading-tight text-primary sm:text-5xl">Una casa más eficiente empieza por entenderla.</h1>
        <p className="mt-6 text-xl leading-relaxed text-muted-foreground">{SITE.description}</p>
      </header>
      <div className="prose-article mt-10">
        <h2>Qué encontrarás aquí</h2>
        <p>Hogar Eficiente es un proyecto editorial en español centrado en el ahorro energético, el confort y el mantenimiento cotidiano de la vivienda. Queremos explicar cuestiones domésticas con palabras claras y pasos que cualquier persona pueda valorar antes de ponerse manos a la obra.</p>
        <h2>Nuestro enfoque</h2>
        <ul>
          <li><strong>Soluciones realistas:</strong> priorizamos hábitos y mejoras sencillas antes que reformas costosas.</li>
          <li><strong>Explicaciones comprensibles:</strong> aclaramos los términos técnicos cuando son necesarios.</li>
          <li><strong>Prudencia:</strong> no prometemos ahorros universales ni presentamos una estimación como si fuera válida para todas las viviendas.</li>
          <li><strong>Seguridad:</strong> indicamos cuándo un problema eléctrico, de gas, estructural o de humedad requiere un profesional cualificado.</li>
        </ul>
        <h2>Cómo preparamos los contenidos</h2>
        <p>Las guías se organizan para ayudar a identificar el problema, comprender sus causas habituales y comparar posibles medidas. Cuando una recomendación depende del tipo de instalación, del clima o de las características del edificio, lo señalamos. Revisamos los contenidos cuando detectamos información que debe actualizarse o aclararse.</p>
        <h2>Quién está detrás</h2>
        <p>Los contenidos se publican bajo la firma editorial <strong>{SITE.author}</strong>. Esta denominación identifica al proyecto y no implica que cada artículo haya sido redactado o revisado por un técnico certificado. No ofrecemos diagnósticos individuales ni sustituimos una inspección profesional.</p>
        <h2>Escríbenos</h2>
        <p>Si detectas un error, quieres proponer un tema o tienes una sugerencia sobre la web, visita nuestra página de <Link to="/contacto">contacto</Link>.</p>
      </div>
    </article>
  );
}
