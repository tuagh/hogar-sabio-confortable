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
      <header className="mt-8"><h1 className="text-4xl font-extrabold text-primary">Aviso legal</h1><p className="mt-4 text-sm text-muted-foreground">Última actualización: 9 de diciembre de 2026</p></header>
      <div className="prose-article mt-8">
        <p><strong>Estado de esta página:</strong> el texto explica las condiciones generales del sitio, pero los datos de identificación del titular y el canal de contacto aún deben completarse antes de considerar este aviso definitivo.</p>
        <h2>1. Titular del sitio</h2>
        <p>Titular: persona física (no sociedad mercantil). Nombre y apellidos legales: <strong>[PENDIENTE DE COMPLETAR]</strong>.</p>
        <p>Domicilio o dirección de un establecimiento permanente en España: <strong>[PENDIENTE DE COMPLETAR]</strong>.</p>
        <p>NIF del titular: <strong>[PENDIENTE DE VERIFICAR Y COMPLETAR]</strong>.</p>
        <p>Correo electrónico u otro medio de comunicación directa y efectiva: <strong>[PENDIENTE DE CONFIGURAR]</strong>.</p>
        <p>Los datos anteriores se completarán con los datos reales del titular, no con información inventada. No se publicará una copia del DNI ni documentación identificativa. La información exigida por el artículo 10 de la LSSI incluye el nombre, domicilio o dirección de establecimiento, un medio de contacto directo y efectivo y el NIF. En una persona física, el NIF suele coincidir con el DNI. No se publicará una copia del documento, solo el dato que legalmente corresponda. Antes de completar esta sección se confirmará quién puede figurar como titular y qué dirección de contacto puede utilizarse legalmente.</p>
        <h2>2. Objeto</h2><p>Este sitio, denominado {SITE.name}, publica contenidos divulgativos sobre ahorro energético, confort y mantenimiento doméstico. La información se ofrece con carácter general y no constituye asesoramiento técnico, jurídico ni profesional individualizado.</p>
        <h2>3. Condiciones de uso</h2><p>La persona usuaria se compromete a utilizar el sitio de forma lícita, sin perjudicar su funcionamiento ni vulnerar derechos de terceros. Los contenidos pueden actualizarse, corregirse o retirarse cuando sea necesario.</p>
        <h2>4. Propiedad intelectual</h2><p>Los textos, elementos gráficos y demás materiales originales del sitio están protegidos por la normativa aplicable. No se autoriza su reproducción o explotación fuera de los límites legales sin permiso de sus titulares. Las marcas y materiales de terceros pertenecen a sus respectivos propietarios.</p>
        <h2>5. Responsabilidad</h2><p>Se procura mantener la información clara y actualizada, pero no se garantiza que resulte adecuada para todas las viviendas o circunstancias. Antes de intervenir en instalaciones eléctricas, de gas, estructuras o elementos potencialmente peligrosos, debe acudirse a personal habilitado.</p>
        <h2>6. Enlaces externos</h2><p>Los enlaces a páginas de terceros se facilitan como referencia. Hogar Eficiente no controla sus contenidos ni sus políticas.</p>
        <h2>7. Legislación aplicable</h2><p>Este sitio se dirige principalmente a personas usuarias de España. La normativa aplicable y los mecanismos de resolución de conflictos se determinarán atendiendo a la identidad y situación del titular y a la actividad efectivamente desarrollada.</p>
      </div>
    </article>
  );
}
