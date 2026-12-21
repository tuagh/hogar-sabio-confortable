import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/creditos-imagenes")({
  head: () => pageHead({
    title: "Créditos de imágenes",
    description: "Autores, fuentes y licencias de las imágenes utilizadas en Hogar Eficiente.",
    path: "/creditos-imagenes",
  }),
  component: CreditsPage,
});

const credits = [
  {
    title: "Bombilla LED de bajo consumo",
    author: "Beendy234",
    license: "CC0 1.0 (dedicación al dominio público)",
    source: "https://commons.wikimedia.org/wiki/File:Led_light_bulb.jpg",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
  {
    title: "Cocina con electrodomésticos modernos",
    author: "Shixart1985",
    license: "Creative Commons Attribution 2.0 Generic (CC BY 2.0)",
    source: "https://commons.wikimedia.org/wiki/File:Kitchen_area_with_modern_appliances_and_wooden_cabinets.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    title: "Condensación en una ventana",
    author: "Doggo19292",
    license: "Dominio público, según declaración del autor",
    source: "https://commons.wikimedia.org/wiki/File:Windowcondensation.jpg",
  },
  {
    title: "Higrómetro analógico",
    author: "CambridgeBayWeather (atribución indicada por Wikimedia Commons)",
    license: "Dominio público, según declaración del autor",
    source: "https://commons.wikimedia.org/wiki/File:Indoor_hygrometer.JPG",
  },
  {
    title: "Sellado alrededor del marco de una ventana",
    author: "Oregon Department of Transportation",
    license: "Creative Commons Attribution 2.0 Generic (CC BY 2.0)",
    source: "https://commons.wikimedia.org/wiki/File:Window_Seal_(5981333909).jpg",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    title: "Burlete con cepillo en la parte inferior de una puerta",
    author: "Brico Depôt",
    license: "Fotografía de producto publicada por Brico Depôt; no se indica una licencia abierta.",
    source: "https://www.bricodepot.es/burlete-bajo-puerta-pvc-con-cepillo-50-mm-x-1-m-blanco-3663602885375",
  },
  {
    title: "Radiador con termostato",
    author: "FrankenBeer",
    license: "Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)",
    source: "https://commons.wikimedia.org/wiki/File:Radiator_with_thermostat_and_heat_cost_allocator.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    title: "Contador eléctrico doméstico",
    author: "NellieBly",
    license: "Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0)",
    source: "https://commons.wikimedia.org/wiki/File:Electric_meter.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  {
    title: "Factura de electricidad en papel",
    author: "Rakoon",
    license: "CC0 1.0 (dedicación al dominio público)",
    source: "https://commons.wikimedia.org/wiki/File:20151210E_electricity_bill_2015.jpg",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },

  {
    title: "Unidad interior de aire acondicionado tipo split",
    author: "Antonio Mette",
    license: "Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)",
    source: "https://commons.wikimedia.org/wiki/File:Split_interni_condizionatori.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    title: "Unidad interior de aire acondicionado tipo split, vista frontal",
    author: "Douglas Paul Perkins",
    license: "Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)",
    source: "https://commons.wikimedia.org/wiki/File:Wall-mount_AC.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    title: "Moho en una pared interior",
    author: "שי אבידן (Shai Avidan)",
    license: "Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)",
    source: "https://commons.wikimedia.org/wiki/File:Mold_on_wall1.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    title: "Ventana abierta",
    author: "Stinglehammer",
    license: "CC0 1.0 (dedicación al dominio público)",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://commons.wikimedia.org/wiki/File:Open_window.jpg",
  },
  {
    title: "Ilustración de una ventana abierta",
    author: "Mcbdixon",
    license: "CC0 1.0 (dedicación al dominio público)",
    source: "https://commons.wikimedia.org/wiki/File:Open_Window_01.png",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
  {
    title: "Detector doméstico de monóxido de carbono",
    author: "Santeri Viinamäki",
    license: "Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)",
    source: "https://commons.wikimedia.org/wiki/File:Carbon_monoxide_alarm.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    title: "Fuga de agua en una tubería corroída",
    author: "Shamrock Lee",
    license: "Creative Commons Attribution 4.0 International (CC BY 4.0)",
    source: "https://commons.wikimedia.org/wiki/File:Leak_in_rusted_pipe_bottom_view.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  },,
  {
    "title": "Contador doméstico de gas natural",
    "author": "RadRafe",
    "license": "Dominio público, según declaración del autor",
    "source": "https://commons.wikimedia.org/wiki/File:Gas_meter.JPG"
  },  {
    "title": "Caldera mural de gas instalada en una cocina",
    "author": "Turbojet",
    "license": "Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)",
    "source": "https://commons.wikimedia.org/wiki/File:Wall_mounted_boiler_in_kitchen.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },  {
    "title": "Humedad ascendente en la parte baja de una pared",
    "author": "Kebabknight",
    "license": "Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)",
    "source": "https://commons.wikimedia.org/wiki/File:Rising-damp.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },  {
    "title": "Deshumidificador doméstico",
    "author": "V.B.Speranza",
    "license": "Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)",
    "source": "https://commons.wikimedia.org/wiki/File:A_Dehumidifier.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },  {
    "title": "Aislamiento acústico con lana mineral",
    "author": "Shacieneg technical",
    "license": "Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)",
    "source": "https://commons.wikimedia.org/wiki/File:Sound_proof.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },  {
    "title": "Imagen termográfica de pérdidas de calor en un edificio",
    "author": "Jim D'Aloisio",
    "license": "CC0 1.0 (dedicación al dominio público)",
    "source": "https://commons.wikimedia.org/wiki/File:Aqua_Tower_thermal_imaging.jpg",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },  {
    "title": "Válvula y llave de purga de un radiador",
    "author": "Sil10napel",
    "license": "Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)",
    "source": "https://commons.wikimedia.org/wiki/File:Radiator_sleutel.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },  {
    "title": "Radiador doméstico de agua",
    "author": "Numéro 1963",
    "license": "Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0)",
    "source": "https://commons.wikimedia.org/wiki/File:Radiateur_maison.JPG",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  }
];

function CreditsPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <nav aria-label="Ruta de navegación" className="text-sm text-muted-foreground">
        <Link to="/" className="hover:text-primary">Inicio</Link> / <span aria-current="page">Créditos de imágenes</span>
      </nav>
      <header className="mt-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">Transparencia</p>
        <h1 className="mt-3 text-4xl font-extrabold text-primary sm:text-5xl">Créditos de imágenes</h1>
        <p className="mt-5 text-lg text-muted-foreground">
          Estas son las atribuciones y licencias registradas para las imágenes utilizadas en los artículos de Hogar Eficiente. Consulta siempre la ficha original para conocer las condiciones de cada archivo.
        </p>
      </header>
      <ol className="mt-10 space-y-6">
        {credits.map((item, index) => (
          <li key={item.source} className="rounded-lg border border-border bg-card p-5">
            <h2 className="font-semibold text-primary">{index + 1}. {item.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">Autor: {item.author}</p>
            <p className="mt-1 text-sm text-muted-foreground">Licencia: {item.license}</p>
            <p className="mt-3 text-sm">
              <a href={item.source} target="_blank" rel="noreferrer" className="font-medium text-primary underline underline-offset-2">Ver fuente original</a>
              {item.licenseUrl && <> · <a href={item.licenseUrl} target="_blank" rel="noreferrer" className="font-medium text-primary underline underline-offset-2">Consultar licencia</a></>}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-sm text-muted-foreground">
        Si una ficha original cambia o detectas una atribución incorrecta, prevalece la información y licencia publicada por el titular en la fuente original.
      </p>
    </article>
  );
}
