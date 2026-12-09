
import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE } from "@/content/site";
import { pageHead, breadcrumbLd } from "@/lib/seo";

export const Route = createFileRoute("/sobre-nosotros")({
  head: () =>
    pageHead({
      title: "Sobre nosotros",
      description:
        "Conoce Hogar Eficiente: guías prácticas para ahorrar energía y mejorar el confort de tu hogar.",
      path: "/sobre-nosotros",
      jsonLd: [
        breadcrumbLd([
          { name: "Inicio", path: "/" },
          { name: "Sobre nosotros", path: "/sobre-nosotros" },
        ]),
      ],
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <nav aria-label="Ruta de navegación" className="mb-8 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-primary hover:underline">
          Inicio
        </Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">Sobre nosotros</span>
      </nav>

      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
        Quiénes somos
      </p>

      <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-primary sm:text-5xl">
        Una casa más eficiente empieza con información clara.
      </h1>

      <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
        {SITE.name} es un proyecto editorial en español que reúne ideas y
        explicaciones prácticas para ahorrar energía, mejorar el confort y
        cuidar la vivienda sin necesidad de afrontar grandes reformas.
      </p>

      <div className="prose prose-lg mt-10 max-w-none prose-headings:font-display prose-headings:text-primary prose-a:text-primary">
        <h2>Qué queremos aportar</h2>
        <p>
          Queremos ayudarte a entender mejor cómo funciona tu casa y qué
          pequeños cambios pueden marcar una diferencia. Hablamos de consumo
          eléctrico, electrodomésticos, humedad, ventilación, aislamiento y
          calefacción con un enfoque cotidiano: soluciones comprensibles,
          realistas y proporcionadas.
        </p>

        <h2>Cómo preparamos nuestros contenidos</h2>
        <ul>
          <li>
            <strong>Priorizamos la utilidad.</strong> Explicamos qué puedes
            comprobar por tu cuenta y qué herramientas o materiales pueden
            servirte.
          </li>
          <li>
            <strong>Evitamos las promesas fáciles.</strong> El ahorro depende
            de la vivienda, los equipos, los hábitos y las tarifas; por eso
            no presentamos estimaciones generales como resultados garantizados.
          </li>
          <li>
            <strong>Señalamos los límites.</strong> Cuando una tarea implica
            riesgos para la seguridad, indicamos cuándo conviene acudir a un
            profesional.
          </li>
          <li>
            <strong>Revisamos y actualizamos.</strong> Los artículos muestran
            sus fechas de publicación y actualización.
          </li>
        </ul>

        <h2>Un contenido divulgativo, no un sustituto profesional</h2>
        <p>
          Nuestros artículos tienen finalidad informativa y educativa. No
          sustituyen una inspección de la vivienda, un diagnóstico técnico
          ni el asesoramiento de instaladores o profesionales cualificados.
          Antes de intervenir en una instalación, sigue las instrucciones
          del fabricante y la normativa aplicable.
        </p>

        <h2>Quién está detrás</h2>
        <p>
          El contenido se publica bajo la firma editorial{" "}
          <strong>{SITE.author}</strong>. El objetivo del proyecto es ofrecer
          información útil y fácil de entender para cualquier persona que
          quiera cuidar su hogar y consumir energía con más criterio.
        </p>
      </div>

      <aside className="mt-12 rounded-lg border border-border bg-card p-6">
        <h2 className="font-display text-xl font-bold text-primary">
          Empieza por aquí
        </h2>
        <p className="mt-2 text-muted-foreground">
          Puedes empezar por nuestras guías de ahorro energético o explorar
          todos los temas disponibles.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to="/categoria/$slug"
            params={{ slug: "ahorro-energetico" }}
            className="inline-flex rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Guías de ahorro energético
          </Link>
          <Link
            to="/"
            className="inline-flex rounded-md border border-primary px-4 py-2.5 text-sm font-semibold text-primary hover:bg-accent"
          >
            Ver todos los artículos
          </Link>
        </div>
      </aside>
    </article>
  );
}
