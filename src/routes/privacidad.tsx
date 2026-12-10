import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacidad")({
  head: () => pageHead({ title: "Política de privacidad", description: "Información sobre el tratamiento de datos personales en Hogar Eficiente.", path: "/privacidad" }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <nav aria-label="Ruta de navegación" className="text-sm text-muted-foreground"><Link to="/" className="hover:text-primary">Inicio</Link> / <span aria-current="page">Privacidad</span></nav>
      <header className="mt-8"><h1 className="text-4xl font-extrabold text-primary">Política de privacidad</h1><p className="mt-4 text-sm text-muted-foreground">Última actualización: 10 de diciembre de 2026</p></header>
      <div className="prose-article mt-8">
        <p><strong>Información pendiente de completar:</strong> antes de activar el formulario públicamente deben incorporarse la identidad legal y los datos de contacto del responsable, y verificarse las condiciones y configuración de los proveedores utilizados. Esta página describe los tratamientos previstos, pero no debe considerarse una auditoría técnica completa.</p>

        <h2>1. Responsable del tratamiento</h2>
        <p>Responsable: persona física titular de Hogar Eficiente. Nombre y apellidos legales: <strong>[PENDIENTE DE COMPLETAR]</strong>.</p>
        <p>Dirección postal a efectos legales y canal directo para cuestiones de privacidad: <strong>[PENDIENTE DE COMPLETAR]</strong>. Estos datos deben facilitarse de forma segura por el titular y revisarse antes de publicar la versión definitiva.</p>

        <h2>2. Datos que se pueden tratar</h2>
        <p>Si se activa el formulario de contacto, se podrán tratar el nombre (opcional), la dirección de correo electrónico y el contenido del mensaje. También pueden tratarse datos técnicos asociados a la conexión y a la prevención del spam, como registros de acceso o dirección IP, por los proveedores que prestan y protegen el servicio.</p>
        <p>La web carga recursos tipográficos desde Google Fonts. Esta conexión con un servicio externo puede comunicar datos técnicos del navegador, incluida la dirección IP. La configuración y la posibilidad de alojar localmente estos recursos deben revisarse.</p>

        <h2>3. Finalidades y bases jurídicas</h2>
        <ul>
          <li><strong>Responder a mensajes:</strong> utilizar los datos del formulario para gestionar consultas, sugerencias, avisos de errores y responder cuando sea necesario. La base jurídica prevista es el interés legítimo en atender comunicaciones dirigidas voluntariamente al proyecto, valorando los derechos y expectativas de quien escribe.</li>
          <li><strong>Seguridad y funcionamiento:</strong> tratar datos técnicos imprescindibles para mantener, proteger y diagnosticar el sitio, según la configuración y las obligaciones aplicables.</li>
        </ul>
        <p>No se deben enviar datos especialmente sensibles ni información que no sea necesaria para la consulta.</p>

        <h2>4. Conservación</h2>
        <p>Los mensajes se conservarán durante el tiempo necesario para gestionarlos y responder. Después se eliminarán o se limitarán, salvo que sea necesario conservarlos durante más tiempo para atender responsabilidades o cumplir obligaciones legales. El responsable debe establecer y aplicar un plazo operativo de revisión y borrado.</p>

        <h2>5. Destinatarios y proveedores</h2>
        <p>El formulario está preparado para utilizar Netlify Forms, servicio del proveedor de alojamiento Netlify. El proveedor puede tratar y almacenar los datos enviados para prestar el servicio y prevenir el spam. Antes de activar el formulario deben revisarse el acuerdo de tratamiento de datos, los subencargados, las ubicaciones de tratamiento, las transferencias internacionales y las garantías aplicables. No se afirma aquí una ubicación o plazo concreto que no se haya verificado.</p>
        <p>También deben revisarse los servicios externos cargados por la web y, si se activa publicidad o analítica, incorporarse la información específica de esos tratamientos antes de que comiencen.</p>

        <h2>6. Derechos</h2>
        <p>Cuando se cumplan los requisitos legales, puedes solicitar el acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad de tus datos. Para ello debe habilitarse un canal directo y efectivo: <strong>[CANAL DE PRIVACIDAD PENDIENTE DE CONFIGURAR]</strong>. También puedes presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD).</p>

        <h2>7. Seguridad y gestión de mensajes</h2>
        <p>El acceso a los mensajes recibidos debe limitarse a quien necesite gestionarlos. El responsable debe revisar periódicamente los envíos legítimos y la carpeta de spam, exportar únicamente cuando sea necesario y eliminar los datos cuando ya no deban conservarse. No deben compartirse públicamente los mensajes ni sus datos personales.</p>

        <h2>8. Cambios</h2>
        <p>Esta información se actualizará cuando cambien los formularios, herramientas, proveedores o finalidades. La política debe revisarse de nuevo antes de activar publicidad, analítica o tecnologías de seguimiento.</p>
      </div>
    </article>
  );
}
