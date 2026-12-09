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
        <p><strong>Importante:</strong> esta política es un borrador de estructura. Antes de activar formularios, analítica, publicidad personalizada o cualquier servicio que trate datos personales, el titular debe verificar los proveedores y completar la información real del tratamiento.</p>
        <h2>1. Responsable del tratamiento</h2><p>Responsable: <strong>[PENDIENTE DE IDENTIFICAR]</strong>.</p><p>Contacto para privacidad: <strong>[PENDIENTE DE CONFIGURAR]</strong>.</p>
        <h2>2. Qué datos se recogen</h2><p>La web no debe solicitar datos personales mediante formularios hasta que exista una configuración y una información de privacidad adecuadas. El proveedor de alojamiento puede tratar datos técnicos necesarios para servir y proteger el sitio, conforme a sus propias condiciones.</p>
        <h2>3. Finalidades y bases jurídicas</h2><p>Las finalidades, bases jurídicas y plazos de conservación deben detallarse para cada herramienta que se active (por ejemplo, formularios, estadísticas o publicidad). No se debe afirmar que existe consentimiento ni una lista de proveedores sin haberlo comprobado.</p>
        <h2>4. Destinatarios y proveedores</h2><p>Antes de publicar la versión definitiva se identificarán los proveedores que puedan acceder a datos, sus funciones y, cuando corresponda, las transferencias internacionales y garantías aplicables.</p>
        <h2>5. Derechos</h2><p>Las personas interesadas pueden tener derecho a solicitar acceso, rectificación, supresión, oposición, limitación y portabilidad, así como a reclamar ante la Agencia Española de Protección de Datos. El canal efectivo para ejercerlos debe añadirse aquí antes de activar tratamientos que lo requieran.</p>
        <h2>6. Cambios</h2><p>Esta información se revisará cuando cambien las herramientas o los tratamientos de datos del sitio.</p>
      </div>
    </article>
  );
}
