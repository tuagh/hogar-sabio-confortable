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
        <p><strong>Estado de esta página:</strong> la web aún no tiene publicidad ni un panel de consentimiento configurado. Esta política no sustituye la auditoría técnica de cookies y tecnologías similares que debe hacerse en producción.</p>
        <h2>1. Qué son las cookies</h2><p>Son pequeños archivos o identificadores que un sitio puede almacenar en el navegador para recordar información, mantener funciones o medir el uso del servicio. También pueden utilizarse tecnologías similares.</p>
        <h2>2. Estado actual</h2><p>El inventario exacto debe comprobarse en el navegador y en las solicitudes de red de la versión publicada. No se afirma que el sitio esté libre de cookies ni se atribuye ninguna cookie a un proveedor sin verificarlo.</p>
        <h2>3. Recursos de terceros</h2><p>La web carga tipografías mediante Google Fonts. Una solicitud a un servicio externo no implica necesariamente que se instale una cookie, pero sí puede comunicar datos técnicos del navegador. Este recurso debe tenerse en cuenta en la revisión de privacidad y de tecnologías utilizadas.</p>
        <h2>4. Tipos de cookies y consentimiento</h2><p>Según su finalidad pueden existir cookies técnicas necesarias, de preferencias, de medición o de publicidad. Las cookies no necesarias y tecnologías equivalentes que requieran consentimiento no deben activarse antes de obtenerlo mediante un mecanismo válido. Rechazar debe ser tan sencillo como aceptar cuando se solicite consentimiento.</p>
        <h2>5. Gestión</h2><p>Puedes revisar y eliminar cookies desde la configuración de tu navegador. Esta opción no sustituye al panel de consentimiento que deba ofrecer el sitio cuando utilice tecnologías no necesarias.</p>
        <h2>6. Cambios</h2><p>Esta política se actualizará tras auditar los servicios y tecnologías efectivamente utilizados en la web y antes de integrar publicidad o analítica.</p>
      </div>
    </article>
  );
}
