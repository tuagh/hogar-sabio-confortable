import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/cookies")({
  head: () => pageHead({ title: "Política de cookies", description: "Información sobre el uso de cookies y tecnologías similares en Hogar Eficiente.", path: "/cookies" }),
  component: CookiesPage,
});

function CookiesPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <nav aria-label="Ruta de navegación" className="text-sm text-muted-foreground"><Link to="/" className="hover:text-primary">Inicio</Link> / <span aria-current="page">Cookies</span></nav>
      <header className="mt-8"><h1 className="text-4xl font-extrabold text-primary">Política de cookies</h1><p className="mt-4 text-sm text-muted-foreground">Última actualización: 9 de diciembre de 2026</p></header>
      <div className="prose-article mt-8">
        <p><strong>Importante:</strong> el inventario siguiente debe contrastarse con las cookies y tecnologías que realmente cargue la web en producción. No se debe activar publicidad o analítica no esencial sin implementar antes el mecanismo de información y consentimiento que corresponda.</p>
        <h2>1. Qué son las cookies</h2><p>Son pequeños archivos o identificadores que un sitio puede almacenar en el navegador para recordar información, mantener funciones o medir el uso del servicio.</p>
        <h2>2. Estado actual</h2><p>La web debe auditarse en el navegador para identificar las cookies propias y de terceros que se instalen. No se declara aquí que el sitio esté libre de cookies ni se atribuye ninguna cookie a un proveedor sin verificarlo.</p>
        <h2>3. Tipos de cookies</h2><p>Según su finalidad pueden existir cookies técnicas necesarias, de preferencias, de medición o de publicidad. Las categorías no esenciales requieren el tratamiento y consentimiento que establezca la normativa aplicable.</p>
        <h2>4. Gestión</h2><p>Puedes revisar y eliminar cookies desde la configuración de tu navegador. Esta opción no sustituye al panel de consentimiento que deba ofrecer el sitio cuando utilice cookies no necesarias.</p>
        <h2>5. Cambios</h2><p>Esta política se actualizará tras auditar los servicios y tecnologías efectivamente utilizados en la web.</p>
      </div>
    </article>
  );
}
