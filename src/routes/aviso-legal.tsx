import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/aviso-legal")({
  head: () => pageHead({ title: "Aviso legal", description: "Información legal y condiciones de uso de la web Hogar Eficiente.", path: "/aviso-legal" }),
  component: LegalPage,
});

function LegalPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <nav aria-label="Ruta de navegación" className="text-sm text-muted-foreground"><Link to="/" className="hover:text-primary">Inicio</Link> / <span aria-current="page">Aviso legal</span></nav>
      <header className="mt-8"><h1 className="text-4xl font-extrabold text-primary">Aviso legal</h1><p className="mt-4 text-sm text-muted-foreground">Última actualización: 10 de diciembre de 2026</p></header>
      <div className="prose-article mt-8">
        <p><strong>Información pendiente:</strong> la identificación legal del titular y los medios de contacto directo deben completarse antes de considerar este aviso definitivo o mantener una actividad económica plenamente operativa.</p>
        <h2>1. Titularidad y objeto</h2>
        <p>Este sitio, denominado {SITE.name}, es un proyecto editorial titularidad de una persona física. Nombre o denominación legal: <strong>[PENDIENTE DE COMPLETAR]</strong>. Domicilio y dirección de contacto: <strong>[PENDIENTE DE COMPLETAR]</strong>. Correo electrónico u otro medio de comunicación directa: <strong>[PENDIENTE DE COMPLETAR]</strong>.</p>
        <p>Publica contenidos divulgativos sobre ahorro energético, confort y mantenimiento doméstico. La información se ofrece con carácter general y no constituye asesoramiento técnico, jurídico ni profesional individualizado.</p>
        <h2>2. Condiciones de uso</h2><p>La persona usuaria se compromete a utilizar el sitio de forma lícita, sin perjudicar su funcionamiento ni vulnerar derechos de terceros. Los contenidos pueden actualizarse, corregirse o retirarse cuando sea necesario.</p>
        <h2>3. Propiedad intelectual</h2><p>Los textos, elementos gráficos y demás materiales originales del sitio están protegidos por la normativa aplicable. No se autoriza su reproducción o explotación fuera de los límites legales sin permiso de sus titulares. Las marcas y materiales de terceros pertenecen a sus respectivos propietarios.</p>
        <h2>4. Responsabilidad</h2><p>Se procura mantener la información clara y actualizada, pero no se garantiza que resulte adecuada para todas las viviendas o circunstancias. Antes de intervenir en instalaciones eléctricas, de gas, estructuras o elementos potencialmente peligrosos, debe acudirse a personal habilitado.</p>
        <h2>5. Enlaces externos</h2><p>Los enlaces a páginas de terceros se facilitan como referencia. Hogar Eficiente no controla sus contenidos ni sus políticas.</p>
        <h2>6. Legislación aplicable</h2><p>Este sitio se dirige principalmente a personas usuarias de España. Se aplicará la normativa española y europea que corresponda, sin perjuicio de las normas imperativas que resulten aplicables en cada caso.</p>
      </div>
    </article>
  );
}
