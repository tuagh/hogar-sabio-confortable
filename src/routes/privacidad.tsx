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
      <header className="mt-8"><h1 className="text-4xl font-extrabold text-primary">Política de privacidad</h1><p className="mt-4 text-sm text-muted-foreground">Última actualización: 9 de diciembre de 2026</p></header>
      <div className="prose-article mt-8">
        <p><strong>Estado de esta página:</strong> es una base informativa que debe revisarse con la identidad real del responsable y con una auditoría de los servicios activos antes de habilitar formularios, analítica o publicidad.</p>
        <h2>1. Responsable del tratamiento</h2><p>Responsable: persona física titular del proyecto. Nombre y apellidos legales: <strong>[PENDIENTE DE COMPLETAR]</strong>.</p><p>Contacto para privacidad: <strong>[PENDIENTE DE CONFIGURAR]</strong>.</p>
        <h2>2. Datos y funcionamiento del sitio</h2><p>Actualmente no se ofrece un formulario para que las personas visitantes envíen datos personales. El proveedor de alojamiento puede tratar datos técnicos, como direcciones IP y registros de conexión, para prestar y proteger el servicio, de acuerdo con sus condiciones y configuración.</p><p>La web también carga recursos tipográficos desde Google Fonts. Esto puede implicar solicitudes al servicio externo y la comunicación de datos técnicos del navegador, como la dirección IP. La configuración debe revisarse antes de cerrar esta política.</p>
        <h2>3. Finalidades y bases jurídicas</h2><p>Las finalidades, bases jurídicas y plazos de conservación se concretarán para cada tratamiento realmente activo. No se activarán formularios, herramientas de analítica ni publicidad personalizada sin revisar previamente su configuración y proporcionar la información correspondiente.</p>
        <h2>4. Destinatarios y proveedores</h2><p>Antes de publicar la versión definitiva se identificarán los proveedores que puedan acceder a datos, sus funciones y, cuando corresponda, las transferencias internacionales y garantías aplicables. No se presenta aquí una lista cerrada de proveedores porque debe verificarse con la configuración real del sitio.</p>
        <h2>5. Derechos</h2><p>Las personas interesadas pueden ejercer, cuando proceda, sus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad, así como presentar una reclamación ante la Agencia Española de Protección de Datos. El canal efectivo para ejercer estos derechos debe completarse antes de considerar definitiva esta política.</p>
        <h2>6. Cambios</h2><p>Esta información se revisará cuando cambien las herramientas, los proveedores o los tratamientos de datos del sitio.</p>
      </div>
    </article>
  );
}
