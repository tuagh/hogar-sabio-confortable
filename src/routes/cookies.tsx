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
      <header className="mt-8"><h1 className="text-4xl font-extrabold text-primary">Política de cookies</h1><p className="mt-4 text-sm text-muted-foreground">Última actualización: 10 de diciembre de 2026</p></header>
      <div className="prose-article mt-8">
        <p><strong>Estado:</strong> Hogar Eficiente ha integrado el código de Google AdSense y ha publicado un mensaje de consentimiento para las normativas europeas en Google Privacy &amp; Messaging. La aparición del mensaje y el comportamiento real de cookies y solicitudes deben comprobarse en producción; no se afirma que la auditoría técnica esté completada ni que AdSense haya aprobado el sitio.</p>
        <h2>1. Qué son las cookies</h2><p>Son pequeños archivos o identificadores que un sitio puede almacenar en el navegador para recordar información, mantener funciones o medir el uso del servicio. También pueden utilizarse tecnologías similares, como almacenamiento local o etiquetas de terceros.</p>
        <h2>2. Estado e inventario</h2><p>El inventario exacto de cookies, almacenamiento y solicitudes de terceros debe comprobarse en el navegador y en las solicitudes de red de la versión publicada. La presencia de un script externo no permite por sí sola afirmar qué cookies concretas se instalan en cada visita; por eso no se publica una lista no verificada.</p>
        <h2>3. Servicios externos</h2><p>La web carga tipografías mediante Google Fonts y contiene el código de integración de Google AdSense. Estos servicios pueden recibir datos técnicos del navegador, como la dirección IP, cuando se realizan solicitudes. La instalación o lectura de cookies y otras tecnologías debe verificarse técnicamente y describirse según la configuración efectiva.</p>
        <h2>4. Consentimiento</h2><p>Las cookies y tecnologías no necesarias que estén sujetas a consentimiento no deben instalarse ni activarse antes de obtenerlo mediante un mecanismo válido. Cuando se solicite consentimiento, rechazar debe ser tan sencillo como aceptar. El mensaje europeo de Google Privacy &amp; Messaging es el mecanismo configurado para gestionar las opciones de consentimiento de publicidad en las regiones cubiertas. Su funcionamiento efectivo debe comprobarse en el sitio publicado y en un navegador sin una elección previa guardada.</p>
        <h2>5. Gestión</h2><p>Puedes revisar y eliminar cookies desde la configuración de tu navegador. Esta opción no sustituye al mecanismo de consentimiento que deba ofrecer el sitio cuando utilice tecnologías no necesarias.</p>
        <h2>6. Cambios</h2><p>Esta política se actualizará después de auditar los servicios y tecnologías efectivamente utilizados en la web y cuando cambien los proveedores o finalidades.</p>
      </div>
    </article>
  );
}
