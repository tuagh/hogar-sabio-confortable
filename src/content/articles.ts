import type { Article, Block } from "./types";

/**
 * Artículos del sitio. Para añadir uno nuevo, copia un objeto, cambia el slug
 * (será la URL /articulos/slug) y rellena sus secciones.
 */
export const ARTICLES: Article[] = [
  {
    slug: "reducir-consumo-electrico-en-casa",
    title: "Cómo reducir el consumo eléctrico en casa sin perder comodidad",
    description:
      "Hábitos y ajustes sencillos para gastar menos electricidad en casa: entender la factura, reducir el consumo en espera, iluminación, cocina y lavado.",
    standfirst:
      "Gastar menos luz no significa vivir peor. La mayor parte del margen está en entender cuándo y en qué se consume, y en corregir pequeños hábitos que se repiten cada día.",
    category: "ahorro-energetico",
    tags: ["factura de la luz", "hábitos", "consumo en espera", "iluminación"],
    published: "2026-11-16",
    updated: "2026-12-01",
    image: { src: "https://upload.wikimedia.org/wikipedia/commons/1/1c/Led_light_bulb.jpg", alt: "Bombilla LED de bajo consumo" },
    sections: [
      {
        id: "empieza-por-la-factura",
        heading: "Empieza por entender tu factura",
        blocks: [
          { type: "p", text: "Antes de cambiar nada, conviene saber de dónde partes. La factura eléctrica suele separar dos conceptos: la potencia contratada, que pagas aunque no consumas, y la energía consumida, medida en kilovatios hora (kWh). Reducir el consumo actúa sobre la segunda parte; revisar la potencia actúa sobre la primera." },
          { type: "p", text: "Si tu contrato distingue franjas horarias, el precio de cada kWh cambia según la hora. En ese caso, mover tareas flexibles —la lavadora, el lavavajillas— a las horas más baratas puede notarse aunque consumas lo mismo. Comprueba en tu factura o en el área de clientes de tu comercializadora qué tipo de tarifa tienes y cuáles son sus franjas." },
          { type: "p", text: "Muchas distribuidoras ofrecen además el historial de consumo por horas a partir del contador digital. Es la herramienta más fiable para ver patrones: picos a la hora de cenar, consumo nocturno que no esperabas o diferencias entre invierno y verano." },
        ],
      },
      {
        id: "consumo-en-espera",
        heading: "El consumo que no ves: aparatos en espera",
        blocks: [
          { type: "p", text: "Televisores, descodificadores, consolas, cargadores o equipos de sonido siguen consumiendo con la luz piloto encendida. Por separado es poco, pero suman las 24 horas del día. Cuánto representa en tu casa depende de cuántos aparatos tengas y de su antigüedad." },
          { type: "ul", items: [
            "Agrupa los equipos del salón o del escritorio en una regleta con interruptor y apágala por la noche.",
            "Desenchufa los cargadores cuando no estén cargando nada.",
            "Revisa en los menús de la televisión o la consola si hay un modo de arranque rápido: suele aumentar el consumo en espera.",
            "No apagues de la regleta el router si de él dependen alarmas, teleasistencia u otros servicios que deban estar siempre conectados.",
          ] },
        ],
      },
      {
        id: "iluminacion",
        heading: "Iluminación: el cambio más fácil",
        blocks: [
          { type: "p", text: "Si aún tienes bombillas incandescentes o halógenas, sustituirlas por LED es de los cambios más sencillos: consumen bastante menos para la misma luz y duran más. Al comprar, fíjate en los lúmenes (la cantidad de luz) más que en los vatios, y en la temperatura de color: los tonos cálidos (alrededor de 2.700–3.000 K) resultan más acogedores en salones y dormitorios." },
          { type: "p", text: "Aprovechar la luz natural, mantener limpias las lámparas y usar luz puntual donde se trabaja, en lugar de iluminar toda la estancia, completan el ahorro sin pérdida de confort." },
        ],
      },
      {
        id: "cocina-y-lavado",
        heading: "Cocina, lavado y frío",
        blocks: [
          { type: "p", text: "Los aparatos que producen calor o frío son los que más pesan en la factura. En [este artículo sobre electrodomésticos](art:electrodomesticos-que-mas-consumen) explicamos cómo identificar cuáles consumen más en tu caso. Algunas pautas generales:" },
          { type: "ul", items: [
            "Lava con programas de baja temperatura o eco cuando la ropa no esté muy sucia: calentar el agua es lo que más energía requiere.",
            "Pon la lavadora y el lavavajillas con carga completa, sin sobrecargarlos.",
            "Usa tapa al cocinar y ajusta el tamaño del recipiente al de la placa o el fuego.",
            "No introduzcas comida caliente en el frigorífico y revisa que las gomas de la puerta cierren bien.",
            "Mantén el frigorífico separado de la pared y lejos de fuentes de calor como el horno o el sol directo.",
            "Si tienes secadora, limpia el filtro tras cada uso y tiende al aire siempre que puedas.",
          ] },
        ],
      },
      {
        id: "climatizacion",
        heading: "Calefacción y aire acondicionado eléctricos",
        blocks: [
          { type: "p", text: "Si te calientas o refrescas con electricidad, la climatización puede ser una parte importante del consumo. Ajustar bien la temperatura y evitar pérdidas de calor tiene más efecto que cualquier otro hábito. Te lo contamos en detalle en [a qué temperatura poner la calefacción](art:temperatura-calefaccion-confort) y en [cómo aislar una ventana del frío sin obras](art:aislar-ventana-del-frio-sin-obras)." },
          { type: "note", tone: "safety", title: "Seguridad con estufas y radiadores eléctricos", text: "No conectes estufas o radiadores eléctricos a regletas o alargadores: enchúfalos directamente a la pared. Mantén una distancia prudente con cortinas, ropa y muebles, y no los dejes encendidos sin supervisión o mientras duermes si el fabricante no lo permite." },
        ],
      },
      {
        id: "checklist",
        heading: "Lista de comprobación rápida",
        blocks: [
          { type: "checklist", title: "Para esta semana", items: [
            "Localizo en mi factura la potencia contratada y el tipo de tarifa.",
            "Consulto mi consumo por horas en la web de la distribuidora o comercializadora.",
            "Agrupo los aparatos del salón en una regleta con interruptor.",
            "Cambio a LED las bombillas que más horas están encendidas.",
            "Programo la lavadora en eco y con carga completa.",
            "Reviso la temperatura y las gomas del frigorífico.",
          ] },
          { type: "p", text: "El ahorro real depende de tus aparatos, de cómo los uses, de tu tarifa y de tu vivienda. Por eso no damos cifras genéricas: lo más útil es comparar tu propio consumo antes y después de cada cambio." },
        ],
      },
    ],
    related: ["electrodomesticos-que-mas-consumen", "temperatura-calefaccion-confort", "aislar-ventana-del-frio-sin-obras"],
  },
  {
    slug: "electrodomesticos-que-mas-consumen",
    title: "Qué electrodomésticos consumen más electricidad y cómo comprobarlo",
    description:
      "Qué aparatos suelen pesar más en el consumo de una vivienda y cómo medir el tuyo con la etiqueta energética, un enchufe medidor o los datos del contador.",
    standfirst:
      "No hay una lista universal: el electrodoméstico que más gasta en una casa puede ser secundario en otra. Lo que sí puedes hacer es medir y comparar con criterio.",
    category: "ahorro-energetico",
    tags: ["electrodomésticos", "etiqueta energética", "medir consumo", "contador"],
    published: "2026-11-20",
    updated: "2026-11-28",
    image: { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Kitchen_area_with_modern_appliances_and_wooden_cabinets.jpg/1280px-Kitchen_area_with_modern_appliances_and_wooden_cabinets.jpg", alt: "Cocina luminosa equipada con electrodomésticos modernos" },
    sections: [
      {
        id: "potencia-y-tiempo",
        heading: "Potencia por tiempo de uso: la clave",
        blocks: [
          { type: "p", text: "El consumo de un aparato depende de dos cosas: la potencia que demanda (en vatios) y el tiempo que está funcionando. Un horno tiene mucha potencia pero se usa poco rato; un frigorífico tiene poca potencia pero funciona todo el día, todos los días. Por eso ambos pueden acabar consumiendo cantidades parecidas a lo largo del año." },
          { type: "p", text: "La fórmula básica es sencilla: potencia en kilovatios multiplicada por horas de uso da los kWh consumidos. Un aparato de 2.000 W (2 kW) funcionando a plena potencia durante media hora consume 1 kWh. Muchos aparatos, como el frigorífico o la lavadora, no funcionan a plena potencia todo el tiempo, así que el cálculo teórico solo sirve como orientación." },
        ],
      },
      {
        id: "los-que-suelen-pesar-mas",
        heading: "Los que suelen pesar más",
        blocks: [
          { type: "p", text: "En términos generales, los equipos que producen calor o frío son los candidatos habituales:" },
          { type: "ul", items: [
            "Calefacción eléctrica, bombas de calor y aire acondicionado, si los tienes.",
            "Termo eléctrico para el agua caliente.",
            "Frigorífico y congelador, por funcionar sin descanso.",
            "Lavadora, lavavajillas y secadora, sobre todo cuando calientan agua o aire.",
            "Horno, placa de cocina y otros aparatos de cocina con resistencia.",
          ] },
          { type: "p", text: "Iluminación, televisores, ordenadores y pequeños aparatos suelen consumir menos de forma individual, aunque varios equipos en espera pueden sumar, como explicamos en [cómo reducir el consumo eléctrico en casa](art:reducir-consumo-electrico-en-casa)." },
        ],
      },
      {
        id: "etiqueta-energetica",
        heading: "Qué te dice la etiqueta energética",
        blocks: [
          { type: "p", text: "La etiqueta energética europea clasifica muchos electrodomésticos en una escala de letras y suele indicar un consumo estimado en condiciones de ensayo normalizadas, por ejemplo por año o por cada 100 ciclos de lavado. Sirve para comparar modelos entre sí antes de comprar, pero tu consumo real variará según cómo los uses." },
          { type: "p", text: "Si tu aparato es antiguo y no conservas la etiqueta, la placa de características (normalmente en la parte trasera o en el marco de la puerta) indica al menos la potencia máxima." },
        ],
      },
      {
        id: "como-medirlo",
        heading: "Tres formas de comprobarlo en tu casa",
        blocks: [
          { type: "ol", items: [
            "Enchufe medidor de consumo: se coloca entre el enchufe y el aparato y muestra el consumo acumulado. Déjalo varios días con aparatos de uso continuo, como el frigorífico, para obtener una cifra representativa.",
            "Datos horarios del contador: en la web o la aplicación de tu distribuidora puedes ver el consumo por horas. Si pones la lavadora a una hora concreta, verás su efecto en esa franja.",
            "Lectura directa del contador: apaga todo lo posible, anota la lectura, enciende un solo aparato durante un tiempo conocido y vuelve a leer. Es menos preciso, pero útil como aproximación.",
          ] },
          { type: "note", tone: "safety", title: "Límites del enchufe medidor", text: "Respeta la potencia máxima que indica el fabricante del medidor. No lo uses con aparatos de gran potencia conectados de forma fija (vitrocerámica, horno empotrado, termo) ni manipules el cuadro eléctrico: para eso, consulta a un instalador autorizado." },
        ],
      },
      {
        id: "que-hacer-con-los-datos",
        heading: "Qué hacer con los datos",
        blocks: [
          { type: "checklist", title: "Después de medir", items: [
            "Anoto el consumo de los tres aparatos que más gastan en mi casa.",
            "Compruebo si alguno consume de forma anormal (frigorífico que no para, termo siempre encendido).",
            "Ajusto hábitos: programas eco, cargas completas, horarios más baratos si mi tarifa los tiene.",
            "Valoro la sustitución solo de aparatos muy antiguos o averiados, comparando etiquetas.",
          ] },
          { type: "p", text: "Cambiar un aparato que funciona bien no siempre compensa: su fabricación también tiene un coste ambiental y económico. Medir primero te ayuda a decidir con datos y no por intuición." },
        ],
      },
    ],
    related: ["reducir-consumo-electrico-en-casa", "temperatura-calefaccion-confort", "reducir-humedad-habitacion"],
  },
  {
    slug: "evitar-condensacion-ventanas",
    title: "Cómo evitar la condensación en las ventanas",
    description:
      "Por qué se empañan y gotean los cristales en invierno, cómo reducir la condensación con ventilación y hábitos, y cuándo es señal de un problema mayor.",
    standfirst:
      "Las gotas en el cristal por la mañana son un aviso: hay más humedad en el aire de la que la superficie fría puede soportar. Entender el porqué es el primer paso para corregirlo.",
    category: "humedad-y-ventilacion",
    tags: ["condensación", "ventanas", "ventilar", "moho"],
    published: "2026-11-23",
    updated: "2026-11-30",
    image: { src: "https://upload.wikimedia.org/wikipedia/commons/0/07/Windowcondensation.jpg", alt: "Cristal de una ventana cubierto de condensación" },
    sections: [
      {
        id: "por-que-ocurre",
        heading: "Por qué ocurre",
        blocks: [
          { type: "p", text: "El aire de casa contiene vapor de agua que generamos al respirar, cocinar, ducharnos o tender la ropa. Cuando ese aire templado toca una superficie fría, como el cristal de una ventana en invierno, se enfría y parte del vapor se convierte en gotas. Es el mismo fenómeno que empaña un vaso frío." },
          { type: "p", text: "Por eso la condensación aparece sobre todo en las mañanas frías, en dormitorios con la puerta cerrada y en ventanas con cristal sencillo o marcos metálicos sin rotura de puente térmico, que están más fríos por dentro." },
        ],
      },
      {
        id: "ventilar-bien",
        heading: "Ventila de forma breve y eficaz",
        blocks: [
          { type: "p", text: "La medida más efectiva es renovar el aire húmedo por aire exterior, que en invierno suele contener menos humedad aunque esté frío. Varios minutos con las ventanas abiertas de par en par, mejor si se crea corriente entre dos fachadas, renuevan el aire sin que paredes y muebles lleguen a enfriarse. Dejar una ventana entreabierta durante horas, en cambio, enfría la estancia y ventila peor." },
          { type: "ul", items: [
            "Ventila los dormitorios al levantarte, que es cuando más humedad acumulan.",
            "Usa el extractor o abre la ventana mientras cocinas y después de la ducha.",
            "Mantén la puerta del baño cerrada mientras sale el vapor y ventílalo después.",
            "No tapes las rejillas de ventilación de la vivienda si las tiene.",
          ] },
        ],
      },
      {
        id: "reducir-vapor",
        heading: "Genera menos vapor en el interior",
        blocks: [
          { type: "ul", items: [
            "Tiende la ropa en el exterior o en una estancia ventilada, no en el dormitorio.",
            "Cocina con tapa y usa la campana desde el principio.",
            "Evita llenar la casa de plantas si ya tienes problemas de humedad.",
            "Si usas estufas de butano o queroseno, ten en cuenta que generan vapor de agua además de calor.",
          ] },
          { type: "note", tone: "safety", title: "Estufas de combustión", text: "Las estufas de butano, gas o queroseno necesitan ventilación para funcionar con seguridad. Nunca las uses en dormitorios ni en estancias cerradas, y sigue siempre las indicaciones del fabricante. Ante síntomas como dolor de cabeza, mareo o somnolencia, apágalas, ventila y sal de la estancia." },
        ],
      },
      {
        id: "temperatura-y-cristales",
        heading: "Temperatura estable y superficies menos frías",
        blocks: [
          { type: "p", text: "Una temperatura interior estable ayuda: las estancias que se calientan y enfrían bruscamente, o que se quedan sin calefacción, condensan más. Descorre las cortinas por la mañana para que el aire templado llegue al cristal y se seque antes." },
          { type: "p", text: "Si las ventanas tienen rendijas o cierran mal, sellarlas mejora el confort, aunque reduce la ventilación involuntaria: deberás ventilar a propósito. Lo explicamos en [cómo aislar una ventana del frío sin obras](art:aislar-ventana-del-frio-sin-obras). A largo plazo, un doble acristalamiento con buen marco reduce mucho la condensación, pero es una inversión que conviene estudiar con un profesional." },
        ],
      },
      {
        id: "cuando-preocuparse",
        heading: "Cuándo es señal de algo más",
        blocks: [
          { type: "p", text: "Un poco de vaho en las mañanas más frías es normal. Conviene investigar si el agua escurre hasta el alféizar a diario, si aparecen manchas negras de moho en las juntas o en las esquinas de la pared, o si la pintura se abomba. En ese caso, revisa nuestra guía sobre [cómo reducir la humedad en una habitación y cuándo buscar ayuda](art:reducir-humedad-habitacion)." },
          { type: "checklist", title: "Rutina contra la condensación", items: [
            "Ventilo cada mañana varios minutos con corriente cruzada.",
            "Seco con un paño las gotas del cristal y el marco cuando aparecen.",
            "Uso extractor al cocinar y tras la ducha.",
            "No tiendo ropa en los dormitorios.",
            "Limpio el carril de la ventana y compruebo que los orificios de desagüe no estén tapados.",
          ] },
        ],
      },
    ],
    related: ["reducir-humedad-habitacion", "aislar-ventana-del-frio-sin-obras", "temperatura-calefaccion-confort"],
  },
  {
    slug: "reducir-humedad-habitacion",
    title: "Cómo reducir la humedad en una habitación y cuándo buscar ayuda",
    description:
      "Cómo medir la humedad de una habitación, distinguir condensación, filtraciones y capilaridad, qué puedes hacer tú y cuándo llamar a un profesional.",
    standfirst:
      "Olor a cerrado, ropa que no se seca o manchas en la pared: la humedad tiene varias causas posibles, y no todas se resuelven ventilando. Saber distinguirlas evita gastar en la solución equivocada.",
    category: "humedad-y-ventilacion",
    tags: ["humedad", "moho", "higrómetro", "deshumidificador"],
    published: "2026-11-26",
    updated: "2026-12-03",
    image: { src: "https://upload.wikimedia.org/wikipedia/commons/a/ad/Indoor_hygrometer.JPG", alt: "Higrómetro analógico para medir la humedad ambiental" },
    sections: [
      {
        id: "medir",
        heading: "Mide antes de actuar",
        blocks: [
          { type: "p", text: "Un higrómetro, que suele venir integrado en muchos termómetros digitales domésticos, indica la humedad relativa del aire. Como referencia orientativa, en una vivienda se suele considerar confortable una humedad relativa intermedia, aproximadamente entre el 40 % y el 60 %. Valores altos de forma sostenida favorecen la condensación y el moho." },
          { type: "p", text: "Coloca el aparato lejos de ventanas, baños y cocina, y anota las lecturas a distintas horas durante varios días. Una lectura aislada dice poco; la tendencia, mucho." },
        ],
      },
      {
        id: "tipos-de-humedad",
        heading: "Identifica el tipo de humedad",
        blocks: [
          { type: "ul", items: [
            "Condensación: aparece en superficies frías (cristales, esquinas, detrás de armarios pegados a fachadas), empeora en invierno y mejora al ventilar. Es la más habitual.",
            "Filtración: entra agua desde fuera, por cubiertas, fachadas, terrazas o carpinterías mal selladas. Suele empeorar cuando llueve y deja manchas con cerco.",
            "Capilaridad: el agua del terreno asciende por los muros en plantas bajas o sótanos. Se ve como una franja húmeda en la parte baja de la pared, a veces con salitre blanco.",
            "Fugas de instalaciones: tuberías o desagües dañados. Producen manchas localizadas que no dependen del tiempo; a veces el contador de agua avanza con todos los grifos cerrados.",
          ] },
        ],
      },
      {
        id: "que-puedes-hacer",
        heading: "Qué puedes hacer tú",
        blocks: [
          { type: "p", text: "Si se trata de condensación, las medidas de [nuestra guía sobre condensación en ventanas](art:evitar-condensacion-ventanas) sirven también para el resto de la habitación. Además:" },
          { type: "ul", items: [
            "Separa unos centímetros los muebles y armarios de las paredes exteriores para que circule el aire.",
            "No llenes en exceso los armarios y ábrelos de vez en cuando.",
            "Mantén una temperatura mínima estable en las habitaciones que no usas.",
            "Valora un deshumidificador en estancias concretas: vacía el depósito con frecuencia y no lo uses como sustituto de ventilar.",
            "Los absorbentes de humedad de sales ayudan en espacios pequeños y cerrados, como armarios, pero su efecto en una habitación entera es limitado.",
          ] },
        ],
      },
      {
        id: "moho",
        heading: "Si ya hay moho",
        blocks: [
          { type: "p", text: "Pequeñas manchas superficiales pueden limpiarse con productos específicos antimoho, siguiendo las instrucciones del envase, con la estancia ventilada y usando guantes. Pintar encima sin resolver la causa solo oculta el problema durante un tiempo." },
          { type: "note", tone: "safety", title: "Precauciones", text: "No mezcles productos de limpieza, especialmente lejía con amoniaco o con productos ácidos: liberan gases tóxicos. Si en casa hay personas con asma, alergias, problemas respiratorios o el sistema inmunitario debilitado, o si el moho ocupa una superficie grande, consulta con un profesional y con su médico antes de intervenir." },
        ],
      },
      {
        id: "cuando-buscar-ayuda",
        heading: "Cuándo buscar ayuda profesional",
        blocks: [
          { type: "checklist", title: "Llama a un profesional si…", items: [
            "La mancha aumenta cuando llueve o aparece en el techo bajo una terraza o cubierta.",
            "Hay una franja húmeda en la parte baja de los muros, con salitre o pintura desconchada.",
            "Sospechas una fuga: manchas localizadas, ruido de agua o el contador avanza sin consumo.",
            "El moho reaparece de forma rápida pese a ventilar y limpiar.",
            "Hay olor intenso a humedad que no desaparece.",
          ] },
          { type: "p", text: "Para filtraciones y capilaridad, lo adecuado es un diagnóstico de un técnico o una empresa especializada. Si vives en un piso y el origen puede estar en elementos comunes o en la vivienda de un vecino, comunícalo también a la comunidad de propietarios y revisa tu seguro de hogar." },
        ],
      },
    ],
    related: ["evitar-condensacion-ventanas", "aislar-ventana-del-frio-sin-obras", "temperatura-calefaccion-confort"],
  },
  {
    slug: "aislar-ventana-del-frio-sin-obras",
    title: "Cómo aislar una ventana del frío sin hacer obras",
    description:
      "Soluciones sin obras para que una ventana deje pasar menos frío: detectar corrientes, burletes, sellado, cortinas, persianas y láminas para cristales.",
    standfirst:
      "Una ventana que cierra mal deja escapar calor y crea corrientes molestas. Antes de pensar en cambiarla, hay varias mejoras de bajo coste que puedes hacer en una tarde.",
    category: "aislamiento",
    alsoIn: ["mejoras-del-hogar"],
    tags: ["ventanas", "burletes", "corrientes de aire", "bricolaje"],
    published: "2026-11-30",
    updated: "2026-12-04",
    image: { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Window_Seal_%285981333909%29.jpg/1280px-Window_Seal_%285981333909%29.jpg", alt: "Sellado de una junta alrededor del marco de una ventana" },
    sections: [
      {
        id: "detectar-fugas",
        heading: "Detecta por dónde entra el aire",
        blocks: [
          { type: "p", text: "Un día de viento, pasa la mano despacio por el contorno de la hoja y el marco: notarás las corrientes. También puedes acercar una vela o una varilla de incienso, con cuidado, y observar si la llama o el humo se mueven. Revisa especialmente las esquinas, la zona de cierre y el cajón de la persiana." },
          { type: "note", tone: "safety", title: "Con llama, con precaución", text: "Si usas una vela, mantenla alejada de cortinas, estores y persianas, y no la dejes nunca sin vigilancia. Si prefieres no usar fuego, una tira de papel fino también sirve para ver las corrientes." },
        ],
      },
      {
        id: "burletes",
        heading: "Burletes: para la junta entre hoja y marco",
        blocks: [
          { type: "p", text: "Los burletes son tiras que rellenan el hueco que queda cuando la ventana está cerrada. Los hay de espuma adhesiva (baratos y fáciles de colocar, pero menos duraderos), de goma o caucho con perfiles en forma de D, E o P según el grosor del hueco, y de cepillo para ventanas correderas." },
          { type: "ol", items: [
            "Limpia y seca bien la superficie del marco donde vas a pegarlo.",
            "Mide el hueco con la ventana cerrada para elegir el grosor adecuado: si es excesivo, la ventana no cerrará bien y forzarás los herrajes.",
            "Pega el burlete sin estirarlo, presionando a lo largo de todo el recorrido.",
            "Comprueba que la ventana cierra sin esfuerzo y repite la prueba de corrientes.",
          ] },
        ],
      },
      {
        id: "sellado",
        heading: "Sellado: para las rendijas fijas",
        blocks: [
          { type: "p", text: "Las rendijas entre el marco y la pared, o en juntas que no se mueven, se sellan con silicona o masilla acrílica apta para exteriores o interiores según el caso. Retira antes el sellado viejo deteriorado y aplica un cordón continuo. No selles nunca las partes que deben abrirse ni los orificios de desagüe del carril de las correderas." },
        ],
      },
      {
        id: "persiana",
        heading: "El cajón de la persiana",
        blocks: [
          { type: "p", text: "El cajón de la persiana suele ser un punto débil. Si es registrable desde dentro, existen kits de aislamiento con láminas o paneles que se adhieren a su interior; también conviene sellar la ranura por la que pasa la cinta con un cepillo pasacinta. Bajar la persiana al anochecer en invierno reduce las pérdidas por el cristal." },
        ],
      },
      {
        id: "textiles-y-laminas",
        heading: "Cortinas, estores y láminas",
        blocks: [
          { type: "ul", items: [
            "Cortinas gruesas o térmicas, que lleguen hasta el suelo y se cierren por la noche. Durante el día, ábrelas si da el sol.",
            "Estores o paneles que queden lo más ajustados posible al hueco.",
            "Láminas plásticas aislantes para cristal: crean una cámara de aire. Son una solución temporal y conviene probar primero en una ventana.",
            "Burletes bajo puerta en la puerta de la estancia para evitar que el aire frío circule por la casa.",
          ] },
        ],
      },
      {
        id: "ventilacion-despues",
        heading: "Después de sellar, ventila",
        blocks: [
          { type: "p", text: "Al reducir las rendijas también reduces la ventilación involuntaria. Mantén la costumbre de ventilar unos minutos al día para evitar que suba la humedad, como explicamos en [cómo evitar la condensación en las ventanas](art:evitar-condensacion-ventanas)." },
          { type: "note", tone: "safety", title: "Gas y combustión", text: "Si en la estancia o en la cocina hay una caldera, calentador o estufa de gas, o cualquier aparato de combustión, no tapes rejillas ni entradas de aire: son obligatorias para su funcionamiento seguro. Consulta a un instalador autorizado antes de sellar en esas estancias." },
          { type: "checklist", title: "Antes de dar por terminada la ventana", items: [
            "He localizado las corrientes y he elegido el burlete según el hueco.",
            "La ventana cierra sin forzar los herrajes.",
            "He sellado solo juntas fijas y he dejado libres los desagües.",
            "He revisado el cajón de la persiana.",
            "Mantengo la rutina diaria de ventilación.",
          ] },
        ],
      },
    ],
    related: ["evitar-condensacion-ventanas", "temperatura-calefaccion-confort", "reducir-consumo-electrico-en-casa"],
  },
  {
    slug: "temperatura-calefaccion-confort",
    title: "A qué temperatura poner la calefacción para mantener el confort",
    description:
      "Cómo elegir la temperatura de la calefacción según la estancia y la hora, usar el termostato y los radiadores con criterio y ganar confort sin derroches.",
    standfirst:
      "No existe un número mágico válido para todas las casas. El confort depende de la persona, la ropa, la humedad y la vivienda, pero hay criterios sensatos para acertar sin pasar frío ni gastar de más.",
    category: "calefaccion-y-climatizacion",
    tags: ["calefacción", "termostato", "radiadores", "confort térmico"],
    published: "2026-12-03",
    updated: "2026-12-05",
    image: { src: "https://upload.wikimedia.org/wikipedia/commons/5/5b/Radiator_with_thermostat_and_heat_cost_allocator.jpg", alt: "Radiador doméstico con válvula termostática" },
    sections: [
      {
        id: "punto-de-partida",
        heading: "Un punto de partida razonable",
        blocks: [
          { type: "p", text: "Muchas guías de eficiencia energética recomiendan, como orientación, temperaturas de alrededor de 19 a 21 °C durante el día en las zonas donde se hace vida, algo menos en los dormitorios por la noche y más bajas cuando la casa está vacía. Tómalo como punto de partida, no como norma: ajusta en pasos pequeños, de grado en grado, y observa cómo te sientes durante varios días." },
          { type: "p", text: "Cada grado de más aumenta el consumo de calefacción; cuánto, depende del sistema, del aislamiento de la vivienda y del clima de tu zona. Por eso merece la pena encontrar la temperatura más baja con la que estás realmente a gusto." },
        ],
      },
      {
        id: "factores-confort",
        heading: "El confort no es solo la temperatura del termostato",
        blocks: [
          { type: "ul", items: [
            "Las paredes y ventanas frías te hacen sentir frío aunque el aire esté templado. Por eso [mejorar las ventanas](art:aislar-ventana-del-frio-sin-obras) puede permitirte bajar el termostato.",
            "Las corrientes de aire en los pies restan mucho confort: revisa puertas y rendijas.",
            "La humedad influye en la sensación térmica; mantenerla en valores moderados ayuda, como explicamos en [cómo reducir la humedad en una habitación](art:reducir-humedad-habitacion).",
            "La ropa de casa, una manta en el sofá o alfombras sobre suelos fríos marcan una diferencia notable.",
          ] },
        ],
      },
      {
        id: "termostato",
        heading: "Usa el termostato y la programación",
        blocks: [
          { type: "p", text: "Un termostato programable o cronotermostato permite que la casa esté caliente cuando la usas y más fresca cuando no. Programa la calefacción para que empiece a calentar un poco antes de levantarte o de volver a casa, y para que baje al irte o a la hora de dormir." },
          { type: "p", text: "Colócalo en una pared interior, lejos de radiadores, ventanas, sol directo y aparatos que den calor; si no, leerá temperaturas que no representan la estancia. Subirlo mucho no calienta más rápido en la mayoría de sistemas: solo hace que la casa se pase de temperatura." },
        ],
      },
      {
        id: "radiadores",
        heading: "Radiadores: pequeñas revisiones",
        blocks: [
          { type: "ul", items: [
            "No los tapes con muebles, ropa ni cubrerradiadores cerrados: bloquean la salida del calor.",
            "Si tienen válvulas termostáticas, regula cada estancia según su uso y cierra parcialmente las que no utilices, sin dejarlas a su suerte si hay riesgo de humedad.",
            "Si un radiador está frío por arriba y caliente por abajo, puede tener aire. Purgarlo es una tarea sencilla en muchos sistemas, pero consulta antes el manual de tu instalación o a tu instalador.",
            "Revisa la presión de la caldera según indique su fabricante, sobre todo después de purgar.",
          ] },
          { type: "note", tone: "safety", title: "Mantenimiento de calderas", text: "Las calderas y otros equipos de combustión deben pasar las revisiones periódicas que exige la normativa y su fabricante, realizadas por una empresa habilitada. No manipules el interior de la caldera ni las conexiones de gas." },
        ],
      },
      {
        id: "rutina",
        heading: "Rutina de invierno",
        blocks: [
          { type: "checklist", title: "Para ajustar tu calefacción", items: [
            "Fijo una temperatura de partida y la ajusto de grado en grado.",
            "Programo horarios según cuándo estamos en casa.",
            "Compruebo que el termostato está bien ubicado.",
            "Despejo radiadores y purgo si hace falta, siguiendo el manual.",
            "Bajo persianas y cierro cortinas al anochecer; las abro si da el sol.",
            "Ventilo unos minutos al día, preferiblemente con la calefacción al mínimo.",
          ] },
          { type: "p", text: "Si en casa hay bebés, personas mayores o con problemas de salud, sus necesidades de temperatura pueden ser diferentes: prioriza su confort y, si tienes dudas, consulta con su médico." },
        ],
      },
    ],
    related: ["aislar-ventana-del-frio-sin-obras", "reducir-consumo-electrico-en-casa", "evitar-condensacion-ventanas"],
  },

  {
    slug: "como-entender-factura-luz",
    title: "Cómo entender la factura de la luz: qué pagas y dónde puedes ahorrar",
    description:
      "Aprende a leer una factura de electricidad en España: potencia contratada, energía consumida, horarios, servicios e impuestos, con consejos para revisarla.",
    standfirst:
      "La factura de la luz puede parecer complicada, pero casi todo se entiende separando dos ideas: lo que pagas por tener potencia disponible y lo que pagas por la electricidad que consumes.",
    category: "ahorro-energetico",
    tags: ["factura de la luz", "potencia contratada", "kWh", "ahorro eléctrico"],
    published: "2026-12-09",
    updated: "2026-12-09",
    image: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/20151210E_electricity_bill_2015.jpg",
      alt: "Factura de electricidad en papel con los conceptos del suministro",
    },
    sections: [
      {
        id: "antes-de-empezar",
        heading: "Antes de mirar los importes: identifica tu contrato",
        blocks: [
          { type: "p", text: "Busca el periodo facturado, la empresa comercializadora, el tipo de tarifa y la potencia contratada. La comercializadora es la empresa que te factura y con la que puedes gestionar cambios de contrato. La distribuidora, en cambio, se ocupa de la red, el contador y la lectura; no la eliges libremente. La CNMC explica esta diferencia en su guía para consumidores." },
          { type: "p", text: "Comprueba también si tienes una tarifa con precio fijo, precios distintos por franjas horarias o un precio que cambia según el mercado. No puedes decidir cuándo ahorrar si no sabes cómo se calcula el precio de la energía en tu contrato." },
        ],
      },
      {
        id: "termino-potencia",
        heading: "1. Potencia contratada: una parte fija",
        blocks: [
          { type: "p", text: "La potencia se mide en kilovatios (kW) y representa la capacidad que tienes contratada para utilizar varios aparatos a la vez. En la factura suele aparecer como término de potencia. Se calcula según los kW contratados, los días facturados y el precio correspondiente." },
          { type: "p", text: "Esta parte se paga aunque durante esos días hayas consumido muy poca electricidad. Por eso, si tienes más potencia de la que necesitas, podrías estar pagando de más. Pero reducirla demasiado puede hacer que salte el limitador cuando coincidan varios aparatos." },
          { type: "ul", items: [
            "Consulta en la factura las potencias contratadas en los periodos punta y valle, si aparecen por separado.",
            "Revisa los datos de potencia máxima demandada en el área de clientes de tu distribuidora.",
            "Piensa qué aparatos utilizas simultáneamente: horno, vitrocerámica, termo, calefacción eléctrica, etc.",
            "Antes de pedir un cambio, comprueba posibles costes y las condiciones con tu comercializadora.",
          ] },
          { type: "note", tone: "info", title: "No reduzcas la potencia a ciegas", text: "La potencia adecuada depende de la instalación y de los aparatos de la vivienda. Usa los datos históricos y evita elegir una cifra solo porque sea la más baja." },
        ],
      },
      {
        id: "energia-consumida",
        heading: "2. Energía consumida: los kWh",
        blocks: [
          { type: "p", text: "La energía consumida se mide en kilovatios hora (kWh). Es la electricidad que realmente has utilizado durante el periodo. El coste se obtiene multiplicando los kWh por el precio que corresponda según tu contrato y, si los hay, los distintos tramos horarios." },
          { type: "p", text: "Por ejemplo, si tu casa consume más electricidad porque utilizas un calefactor, un termo eléctrico o una secadora, aumentará esta parte de la factura. Para localizar qué aparatos pesan más, puedes seguir nuestra guía sobre [cómo comprobar el consumo de los electrodomésticos](art:electrodomesticos-que-mas-consumen)." },
          { type: "p", text: "Compara los kWh de facturas de periodos parecidos, no solo el importe en euros. Si el precio de la energía ha cambiado, la factura puede subir aunque hayas consumido lo mismo. También conviene comparar periodos con una duración similar." },
        ],
      },
      {
        id: "horarios-y-otros-conceptos",
        heading: "3. Horarios, servicios y otros conceptos",
        blocks: [
          { type: "p", text: "Si tu contrato tiene discriminación horaria, verás el consumo repartido en periodos, normalmente punta, llano y valle. Los horarios concretos dependen de la tarifa y del calendario aplicable. Mover lavadoras o lavavajillas a horas más económicas solo ayuda si tu contrato realmente ofrece precios diferentes por hora." },
          { type: "p", text: "Revisa también si aparecen alquiler del contador, servicios de mantenimiento, seguros u otros conceptos adicionales. Comprueba si los has contratado, cuánto cuestan y si tienen permanencia o condiciones de cancelación. No confundas estos servicios con el suministro eléctrico en sí." },
          { type: "p", text: "La factura puede incluir además peajes, cargos, impuestos y otros conceptos regulados. Sus importes y tipos pueden cambiar, así que no conviene utilizar porcentajes antiguos como si fueran permanentes. La CNMC ofrece información para entender los componentes de la factura en cnmc.es." },
        ],
      },
      {
        id: "pasos-para-revisar",
        heading: "4. Cómo revisar tu factura en diez minutos",
        blocks: [
          { type: "checklist", title: "Lista rápida", items: [
            "Compruebo las fechas del periodo facturado y los días incluidos.",
            "Anoto los kWh consumidos y los comparo con el periodo anterior.",
            "Localizo la potencia contratada y reviso si se ajusta a mis necesidades.",
            "Identifico si mi precio cambia según la hora o es el mismo todo el día.",
            "Reviso servicios adicionales, alquiler del contador e impuestos.",
            "Guardo la factura y consulto los datos horarios si necesito investigar un consumo elevado.",
          ] },
          { type: "p", text: "Si no entiendes un concepto, consulta primero el apartado de ayuda de tu comercializadora o la información para consumidores de la CNMC. Para comparar ofertas, utiliza el comparador oficial de la CNMC y revisa las condiciones completas, no solo el precio anunciado." },
        ],
      },
      {
        id: "donde-ahorrar",
        heading: "5. Dónde puedes intentar ahorrar",
        blocks: [
          { type: "ul", items: [
            "Si la potencia parece excesiva, estudia los datos de demanda antes de solicitar un cambio.",
            "Si pagas precios diferentes por hora, desplaza algunos consumos flexibles a los periodos más baratos.",
            "Reduce los kWh que no necesitas con hábitos sencillos y revisando los aparatos de mayor consumo.",
            "Comprueba si pagas servicios adicionales que no utilizas y consulta cómo cancelarlos si procede.",
            "Compara tu contrato periódicamente, prestando atención a revisiones de precio, permanencias y servicios incluidos.",
          ] },
          { type: "p", text: "Puedes empezar por [reducir el consumo eléctrico en casa sin perder comodidad](art:reducir-consumo-electrico-en-casa). Recuerda que una factura más baja no depende de un único truco: hay que distinguir entre consumo, potencia y precio contratado." },
          { type: "note", tone: "info", title: "Una última precaución", text: "No compartas públicamente una factura completa: puede incluir tu nombre, dirección, CUPS y otros datos personales. Si pides ayuda para interpretarla, oculta primero esa información." },
        ],
      },
    ],
    related: ["reducir-consumo-electrico-en-casa", "electrodomesticos-que-mas-consumen", "temperatura-calefaccion-confort"],
  },


  {
    slug: "como-elegir-potencia-contratada",
    title: "Cómo saber si tienes demasiada potencia contratada en casa",
    description:
      "Aprende qué significa la potencia contratada, dónde consultar la potencia máxima que necesitas y qué revisar antes de pedir una reducción.",
    standfirst:
      "La potencia contratada influye en una parte fija de la factura. Revisar tus datos puede ayudarte a saber si tienes margen para ajustarla, pero bajarla sin comprobarlo puede provocar cortes.",
    category: "ahorro-energetico",
    tags: ["potencia contratada", "factura de la luz", "kW", "ahorro"],
    published: "2026-12-09",
    updated: "2026-12-09",
    image: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Electric_meter.jpg",
      alt: "Contador eléctrico doméstico en un edificio residencial",
    },
    sections: [
      {
        id: "que-es",
        heading: "Qué es la potencia contratada",
        blocks: [
          { type: "p", text: "La potencia contratada, medida en kilovatios (kW), indica la cantidad de electricidad que puedes utilizar al mismo tiempo. No es lo mismo que la energía consumida, que se mide en kilovatios hora (kWh): la potencia se relaciona con cuántos aparatos funcionan simultáneamente y la energía con cuánto tiempo los utilizas." },
          { type: "p", text: "En las viviendas con tarifa 2.0TD puedes tener una potencia contratada para el periodo punta y otra para el valle. Estos datos aparecen en la factura, normalmente en el apartado de datos del contrato o en el término de potencia. Para entender el resto de conceptos, consulta [nuestra guía para leer la factura de la luz](art:como-entender-factura-luz)." },
        ],
      },
      {
        id: "como-saber",
        heading: "Cómo saber si tienes más potencia de la necesaria",
        blocks: [
          { type: "p", text: "No basta con mirar la potencia contratada y decidir que es alta. Lo útil es compararla con la potencia máxima que realmente has demandado. La CNMC indica que las personas consumidoras con potencia igual o inferior a 15 kW pueden consultar estos máximos en la factura y en el área de clientes de su distribuidora." },
          { type: "ol", items: [
            "Busca en tus facturas la potencia contratada en los periodos punta y valle.",
            "Localiza la potencia máxima demandada durante el último año, si aparece en la factura.",
            "Si no la encuentras, entra en el área de clientes de tu distribuidora o consulta tus datos en Datadis (datadis.es).",
            "Compara los máximos registrados con la potencia que tienes contratada y observa si existe un margen constante.",
          ] },
          { type: "p", text: "La herramienta «Entiende tu factura» de la CNMC también permite visualizar la potencia contratada y la demandada. Puedes encontrarla en cnmc.es, dentro del apartado de consumidores de energía." },
        ],
      },
      {
        id: "por-que-salta",
        heading: "Por qué puede saltar la luz si te quedas corto",
        blocks: [
          { type: "p", text: "Si conectas varios aparatos potentes al mismo tiempo —por ejemplo, horno, placa, lavadora y termo eléctrico— puedes superar la potencia disponible. En una instalación doméstica habitual, el control de potencia puede interrumpir el suministro hasta que desconectes algún aparato y restablezcas el servicio." },
          { type: "ul", items: [
            "Observa qué aparatos estaban funcionando cuando se produjo el corte.",
            "Evita poner en marcha a la vez varios equipos de gran potencia si la instalación va justa.",
            "No manipules el cuadro eléctrico ni los elementos precintados del contador.",
          ] },
          { type: "note", tone: "info", title: "No busques la potencia más baja posible", text: "El objetivo es ajustar la potencia a tus necesidades reales, no reducirla al mínimo. Si en casa hay equipos eléctricos importantes o necesidades especiales, tenlo en cuenta antes de cambiar el contrato." },
        ],
      },
      {
        id: "antes-de-cambiar",
        heading: "Qué debes revisar antes de solicitar un cambio",
        blocks: [
          { type: "ul", items: [
            "Comprueba los máximos de potencia de varios meses y no tomes la decisión por un único día.",
            "Ten en cuenta los aparatos que utilizas en invierno y en verano: la demanda puede variar según la estación.",
            "Revisa si tienes potencias distintas en punta y valle y si te conviene mantener esa diferencia.",
            "Pregunta a tu comercializadora si el cambio tiene algún coste y cuáles son las condiciones aplicables.",
          ] },
          { type: "p", text: "La solicitud se tramita con la comercializadora, aunque los datos de medida los facilita la distribuidora. Según la información de la CNMC, la potencia se puede modificar con carácter general una vez cada doce meses; consulta las condiciones de tu contrato antes de solicitarlo." },
        ],
      },
      {
        id: "resumen",
        heading: "Resumen: comprueba antes de tocar nada",
        blocks: [
          { type: "checklist", title: "Tu revisión rápida", items: [
            "He localizado la potencia contratada en mi factura.",
            "He consultado la potencia máxima demandada del último año.",
            "He tenido en cuenta los aparatos que pueden funcionar a la vez.",
            "He comprobado si tengo dos potencias diferentes por horario.",
            "He preguntado a mi comercializadora por las condiciones y posibles costes.",
          ] },
          { type: "p", text: "Si los datos muestran que tienes margen, puedes valorar una reducción informada. Si no lo tienes claro, pide a tu comercializadora que te explique las opciones antes de aceptar un cambio. Para seguir revisando la factura, vuelve a [la guía para entender sus conceptos](art:como-entender-factura-luz)." },
        ],
      },
    ],
    related: ["como-entender-factura-luz", "reducir-consumo-electrico-en-casa", "electrodomesticos-que-mas-consumen"],
  },
  {
    slug: "como-mantener-la-casa-fresca-en-verano",
    title: "Cómo mantener la casa fresca en verano sin disparar el aire acondicionado",
    description: "Medidas para reducir el calor en casa: persianas, ventilación nocturna, toldos, ventiladores y uso eficiente del aire acondicionado.",
    standfirst: "Antes de bajar más el termostato, conviene impedir que el calor entre y aprovechar las horas frescas. Estas medidas ayudan a mejorar el confort y a usar menos refrigeración.",
    category: "calefaccion-y-climatizacion",
    tags: ["calor en casa", "verano", "ventilador", "aire acondicionado", "protección solar"],
    published: "2026-12-10", updated: "2026-12-10",
    image: { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Deckenventilator.jpg?width=1280", alt: "Ventilador de techo instalado en una habitación" },
    sections: [
      { id: "evita-calor", heading: "Evita que el sol caliente la vivienda", blocks: [
        { type: "p", text: "La primera medida suele ser controlar la radiación solar. Baja persianas, toldos o estores exteriores en las horas de más sol, sobre todo en ventanas orientadas al este y al oeste. Una protección exterior detiene parte de la radiación antes de que atraviese el vidrio." },
        { type: "ul", items: ["Mantén cerradas ventanas y protecciones solares durante las horas más calurosas si fuera hace más calor que dentro.", "Da prioridad a toldos, persianas y contraventanas en las fachadas expuestas.", "Reduce el uso de horno y otros aparatos que desprenden calor en las horas centrales.", "No tapes rejillas de ventilación ni modifiques sistemas obligatorios."] }
      ]},
      { id: "ventilar", heading: "Ventila cuando el aire exterior esté más fresco", blocks: [
        { type: "p", text: "Abre ventanas a primera hora y por la noche cuando la temperatura exterior sea inferior a la interior. Crea ventilación cruzada si es seguro. Cuando la calle siga más caliente, vuelve a cerrar y proteger la vivienda." },
        { type: "note", tone: "info", title: "No hay un horario universal", text: "En noches muy cálidas o húmedas, el aire exterior puede no refrescar la casa. Compara la temperatura interior y exterior y prioriza siempre la seguridad y la calidad del aire." }
      ]},
      { id: "ventilador-aire", heading: "Ventilador o aire acondicionado: cuándo usar cada uno", blocks: [
        { type: "p", text: "Un ventilador mueve el aire y aumenta la evaporación del sudor: mejora la sensación térmica, pero no enfría la habitación. Puede bastar con calor moderado; apágalo al salir porque normalmente refresca a las personas, no la estancia." },
        { type: "p", text: "Si utilizas aire acondicionado, ajusta una temperatura razonable y no fijes el mínimo pensando que enfriará antes. El IDAE propone 26 °C o más como referencia general, adaptándola a la humedad, actividad y salud de quienes viven en casa. Limpia los filtros según el fabricante. Consulta las [recomendaciones del IDAE](https://idae.es/ahorra-energia/recomendaciones-para-el-ahorro-energetico-en-hogares) y, para el invierno, [cómo ajustar la calefacción](art:temperatura-calefaccion-confort)." }
      ]},
      { id: "mejoras", heading: "Si la casa sigue acumulando calor", blocks: [
        { type: "p", text: "Si el calor persiste incluso de noche, revisa el aislamiento de cubierta y fachadas, las sombras exteriores y las infiltraciones. Una evaluación energética puede ayudar a priorizar mejoras. En una vivienda alquilada, consulta al propietario antes de instalar elementos fijos." },
        { type: "p", text: "El coste depende de orientación, dimensiones y tipo de protección. Empieza por medidas reversibles; para toldos, carpinterías o aislamiento pide varios presupuestos y comprueba permisos de comunidad o municipio." },
        { type: "checklist", title: "Rutina para los días calurosos", items: ["Bajo toldos y persianas antes del sol directo.", "Ventilo cuando el exterior está más fresco.", "Uso ventilador solo en estancias ocupadas.", "Limpio los filtros del aire acondicionado según el manual."] }
      ]}
    ],
    related: ["temperatura-calefaccion-confort", "aislar-ventana-del-frio-sin-obras", "evitar-condensacion-ventanas"]
  },
  {
    slug: "ahorrar-agua-caliente-ducha-termo",
    title: "Cómo ahorrar energía con el agua caliente: ducha, grifos y termo eléctrico",
    description: "Consejos para gastar menos agua y energía en la ducha y el termo: caudal, temperatura, aislamiento y mantenimiento seguro.",
    standfirst: "El agua caliente requiere energía cada vez que la calentamos. Ajustar el caudal, evitar pérdidas y revisar el termo puede reducir el consumo sin renunciar a una ducha cómoda.",
    category: "ahorro-energetico",
    tags: ["agua caliente", "termo eléctrico", "ducha", "ahorro de agua", "ACS"],
    published: "2026-12-10", updated: "2026-12-10",
    image: { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Shower_head.JPG?width=1280", alt: "Cabezal de ducha doméstico" },
    sections: [
      { id: "consumo", heading: "Por qué el agua caliente influye en la factura", blocks: [
        { type: "p", text: "La energía sirve para elevar la temperatura del agua y, en los sistemas con acumulación, compensar las pérdidas de calor del depósito y las tuberías. El gasto depende del número de personas, duración de las duchas, caudal, temperatura de entrada, equipo y tarifa." },
        { type: "p", text: "El IDAE indica que una ducha suele requerir bastante menos agua y energía que un baño. La diferencia real depende del volumen utilizado y de cómo se caliente el agua." }
      ]},
      { id: "ducha", heading: "Reduce el agua sin perder comodidad", blocks: [
        { type: "ul", items: ["Acorta unos minutos la ducha si actualmente es larga.", "Instala un cabezal eficiente compatible con la presión y el calentador.", "Cierra el grifo mientras te enjabonas o cepillas los dientes.", "Repara goteos y fugas: también se pierde agua ya calentada.", "Valora aireadores y grifos termostáticos si vas a renovar la grifería."] },
        { type: "p", text: "Puedes medir el caudal con un recipiente graduado y un cronómetro antes de comprar accesorios. Un caudal excesivamente bajo puede resultar incómodo o no ser adecuado para algunos calentadores." }
      ]},
      { id: "termo", heading: "Cómo usar un termo eléctrico con criterio", blocks: [
        { type: "p", text: "Consulta el manual para conocer el ajuste recomendado, la programación y el mantenimiento. No bajes la temperatura de forma arbitraria: el control sanitario frente a Legionella depende del diseño, acumulación y régimen de funcionamiento. Si tienes dudas, pide orientación profesional." },
        { type: "ul", items: ["Programa el calentamiento para adaptarlo a los horarios solo si el equipo permite hacerlo con seguridad.", "Comprueba si depósito y tuberías accesibles están aislados; no cubras controles ni conexiones.", "No manipules válvulas de seguridad, conexiones eléctricas ni el interior del termo.", "Ante fugas, ruidos anómalos o disparos eléctricos, deja de usarlo y llama a un técnico."] },
        { type: "note", tone: "safety", title: "Precaución sanitaria y eléctrica", text: "No existe una temperatura única adecuada para todos los termos e instalaciones. Sigue el manual y las indicaciones de mantenimiento; cualquier modificación eléctrica o hidráulica debe hacerla personal cualificado." }
      ]},
      { id: "costes", heading: "Qué mejoras cuestan poco y cuándo renovar", blocks: [
        { type: "p", text: "Los cambios de hábitos no requieren inversión. Los cabezales y aireadores suelen ser pequeñas compras, con precios variables según caudal y materiales. Aislar tuberías accesibles puede ser económico en materiales, aunque el acceso y la instalación cambian el coste." },
        { type: "p", text: "Cambiar un termo que funciona no siempre compensa. Compara etiqueta energética, capacidad, pérdidas estáticas, consumo declarado y coste total de instalación, incluida la retirada del antiguo equipo. Consulta las [recomendaciones del IDAE](https://idae.es/ahorra-energia/recomendaciones-para-el-ahorro-energetico-en-hogares) y [cómo entender la factura](art:como-entender-factura-luz)." },
        { type: "checklist", title: "Revisión rápida", items: ["Mido el caudal de la ducha.", "Compruebo si hay goteos.", "Reviso manual y programación del termo.", "Compruebo el aislamiento accesible.", "Comparo costes antes de sustituir el equipo."] }
      ]}
    ],
    related: ["como-entender-factura-luz", "electrodomesticos-que-mas-consumen", "reducir-consumo-electrico-en-casa"]
  },

  {
    slug: "usar-aire-acondicionado-eficientemente",
    title: "Cómo usar el aire acondicionado de forma eficiente sin pasar calor",
    description: "Ajustes de temperatura, ventilación, filtros y hábitos para mejorar el confort con aire acondicionado y evitar un consumo eléctrico innecesario.",
    standfirst: "No hace falta poner el termostato al mínimo para notar alivio. La temperatura elegida, el uso de persianas y el mantenimiento del equipo influyen en el confort y en la electricidad que consume.",
    category: "calefaccion-y-climatizacion",
    tags: ["aire acondicionado", "refrigeración", "filtros", "confort térmico"],
    published: "2026-12-11",
    updated: "2026-12-11",
    image: { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Wall-mount_AC.jpg?width=1280", alt: "Unidad interior de aire acondicionado tipo split instalada en una estancia" },
    sections: [
      { id: "temperatura", heading: "Elige una temperatura razonable", blocks: [
        { type: "p", text: "El IDAE recomienda ajustar la refrigeración a 26 °C o más, siempre que resulte confortable y se adapte a las condiciones de la vivienda y de las personas que la ocupan. No conviertas el mando en una carrera por alcanzar la temperatura más baja: seleccionar 18 °C no hace que el equipo enfríe más rápido, pero puede prolongar el funcionamiento y provocar frío excesivo." },
        { type: "p", text: "La sensación térmica también depende de la humedad, la ropa, la actividad y el movimiento del aire. Si tienes dudas sobre el ajuste de calefacción en los meses fríos, consulta [nuestra guía de temperatura de calefacción](art:temperatura-calefaccion-confort)." }
      ]},
      { id: "evita-calor", heading: "Reduce el calor antes de encenderlo", blocks: [
        { type: "ul", items: [
          "Baja toldos y persianas en las horas de más sol, especialmente en ventanas orientadas al sur y al oeste.",
          "Cierra puertas y ventanas mientras funciona el equipo, pero ventila cuando el exterior esté más fresco.",
          "Apaga luces y aparatos que desprendan calor cuando no sean necesarios.",
          "Usa ventiladores para mover el aire: pueden mejorar la sensación de confort con un consumo generalmente bajo.",
          "Evita colocar muebles o cortinas delante de la unidad interior, porque dificultan la circulación del aire."
        ]},
        { type: "p", text: "En viviendas con buena ventilación nocturna, abrir a primera hora de la mañana o por la noche puede ayudar a expulsar el calor acumulado. Cierra después cuando la temperatura exterior empiece a subir." }
      ]},
      { id: "filtros", heading: "Limpia los filtros y cuida el equipo", blocks: [
        { type: "p", text: "Los filtros acumulan polvo y pelusas. Revisa el manual del fabricante para conocer la frecuencia y el procedimiento de limpieza: en muchos equipos domésticos se pueden retirar, limpiar con cuidado y volver a colocar una vez secos. No uses productos agresivos ni pongas en marcha el aparato con filtros húmedos." },
        { type: "p", text: "Mantén despejada la entrada y salida de aire de las unidades. La unidad exterior también necesita espacio para expulsar calor; no la tapes ni bloquees sus rejillas." },
        { type: "note", tone: "safety", title: "Cuándo llamar a un técnico", text: "Si enfría mucho menos que antes, gotea de forma anormal, hace ruidos nuevos o muestra errores, consulta el manual y contacta con un profesional. No manipules el circuito frigorífico ni intentes rellenar refrigerante por tu cuenta." }
      ]},
      { id: "modo-y-programacion", heading: "Aprovecha los modos y la programación", blocks: [
        { type: "ul", items: [
          "Usa el modo refrigeración cuando necesites bajar la temperatura; el modo deshumidificación puede ser útil en ciertas condiciones, pero no sustituye a ventilar ni siempre consume menos.",
          "Activa el temporizador si sabes cuándo vas a llegar o salir, sin dejar el equipo funcionando en habitaciones vacías.",
          "Dirige las lamas para evitar que el chorro de aire dé directamente sobre las personas.",
          "Si el equipo tiene modo automático o eco, comprueba en el manual cómo regula la temperatura y el ventilador."
        ]},
        { type: "p", text: "El consumo real depende del aislamiento, el tamaño de la estancia, la temperatura exterior, la orientación y el estado del aparato. Compara tus propios datos de consumo antes y después de cambiar hábitos; puedes apoyarte en [cómo consultar tu factura de luz](art:como-entender-factura-luz)." }
      ]},
      { id: "lista", heading: "Lista rápida antes de encenderlo", blocks: [
        { type: "checklist", title: "Una rutina sencilla", items: [
          "Bajo toldos o persianas antes de que entre el sol directo.",
          "Cierro puertas y ventanas mientras refrigero.",
          "Ajusto el termostato a una temperatura confortable, sin extremos.",
          "Compruebo que los filtros estén limpios y secos.",
          "Evito obstáculos delante de las unidades.",
          "Apago o programo el equipo cuando la estancia queda vacía."
        ]}
      ]}
    ],
    related: ["como-mantener-la-casa-fresca-en-verano", "temperatura-calefaccion-confort", "reducir-consumo-electrico-en-casa"]
  },
  {
    slug: "ventilar-casa-en-invierno-sin-perder-calor",
    title: "Cómo ventilar la casa en invierno sin perder demasiado calor",
    description: "Cuándo abrir las ventanas en invierno, cuánto tiempo ventilar y cómo renovar el aire sin enfriar paredes y muebles ni favorecer la humedad.",
    standfirst: "En invierno también hay que renovar el aire interior. La clave es ventilar de forma breve y eficaz, y aprovechar el momento adecuado para no enfriar innecesariamente la vivienda.",
    category: "humedad-y-ventilacion",
    tags: ["ventilación", "invierno", "calidad del aire", "humedad"],
    published: "2026-12-11",
    updated: "2026-12-11",
    image: { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Open_window.jpg?width=1280", alt: "Ventana abierta para renovar el aire de una habitación" },
    sections: [
      { id: "por-que-ventilar", heading: "Por qué hay que ventilar incluso cuando hace frío", blocks: [
        { type: "p", text: "Al respirar, cocinar, ducharnos y secar ropa añadimos vapor de agua y otros contaminantes al aire interior. Si no se renueva, pueden acumularse humedad, olores y partículas. Ventilar ayuda a mejorar la calidad del aire y a controlar la condensación, aunque no soluciona por sí sola una filtración o un problema constructivo." },
        { type: "p", text: "Si aparecen gotas en los cristales, manchas o moho, consulta también [cómo evitar la condensación en las ventanas](art:evitar-condensacion-ventanas) y [cómo reducir la humedad de una habitación](art:reducir-humedad-habitacion)." }
      ]},
      { id: "momento", heading: "Elige el momento y ventila de forma breve", blocks: [
        { type: "p", text: "El IDAE aconseja abrir las ventanas unos pocos minutos en invierno para renovar el aire y minimizar la pérdida de calor. Como pauta práctica, ventila cuando la calefacción esté apagada o reducida y, si es posible, crea una corriente abriendo ventanas en lados opuestos durante un intervalo corto. Después, cierra bien antes de volver a calentar." },
        { type: "image", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Open_Window_01.png?width=1000", alt: "Ilustración sencilla de una ventana abierta", caption: "Una apertura breve y eficaz permite renovar el aire sin dejar la ventana entreabierta durante horas." },
        { type: "p", text: "El tiempo exacto depende del tamaño de la vivienda, el número de personas, el viento y el tipo de ventanas. No existe una duración universal: observa cómo se renueva el aire y sigue las instrucciones de cualquier sistema de ventilación mecánica instalado." }
      ]},
      { id: "habitos", heading: "Reduce la humedad que generas dentro", blocks: [
        { type: "ul", items: [
          "Enciende la campana extractora al cocinar y mantenla el tiempo necesario después.",
          "Usa el extractor del baño durante y después de la ducha si la vivienda dispone de él.",
          "Evita secar grandes cantidades de ropa en dormitorios; si no tienes alternativa, elige una estancia ventilada.",
          "Mantén libres las rejillas de ventilación y no las tapes para evitar corrientes.",
          "Abre las cortinas durante el día para aprovechar el sol y ciérralas por la noche para reducir la sensación de superficie fría."
        ]},
        { type: "note", tone: "safety", title: "No bloquees la ventilación obligatoria", text: "Si tienes aparatos de combustión, rejillas permanentes o un sistema de ventilación diseñado para funcionar continuamente, no los anules ni modifiques. Sigue las instrucciones del fabricante y consulta a un profesional si notas problemas de tiro, olores de combustión o síntomas como mareo y dolor de cabeza." }
      ]},
      { id: "calefaccion", heading: "Coordina la ventilación con la calefacción", blocks: [
        { type: "p", text: "Evita dejar una ventana inclinada o entreabierta durante horas con la calefacción encendida: puede enfriar paredes y muebles y aumentar las pérdidas de calor. Es preferible una renovación breve, cerrar bien y después recuperar la temperatura de confort." },
        { type: "p", text: "Ajusta la calefacción a los horarios reales de uso y evita cambios extremos. En [nuestra guía sobre temperatura de calefacción](art:temperatura-calefaccion-confort) encontrarás pautas para combinar confort y consumo." }
      ]},
      { id: "rutina", heading: "Rutina sencilla para los días fríos", blocks: [
        { type: "checklist", title: "Cada día", items: [
          "Ventilo brevemente las estancias ocupadas, especialmente dormitorios por la mañana.",
          "Uso extractores o campana cuando genero vapor.",
          "Compruebo que las rejillas no estén obstruidas.",
          "Cierro las ventanas antes de volver a encender la calefacción.",
          "Vigilo si aparecen condensación persistente, manchas o malos olores."
        ]},
        { type: "p", text: "Si la humedad o el moho persisten pese a ventilar y reducir el vapor, busca la causa antes de comprar un deshumidificador o tapar la mancha. Puede haber una filtración, un puente térmico o un fallo de ventilación que requiera diagnóstico profesional." }
      ]}
    ],
    related: ["evitar-condensacion-ventanas", "reducir-humedad-habitacion", "temperatura-calefaccion-confort"]
  },
  {
    slug: "aislar-puertas-y-persianas-sin-obras",
    title: "Cómo aislar puertas y persianas para evitar pérdidas de energía sin obras",
    description: "Aprende a detectar corrientes bajo las puertas y en los cajones de persiana, elegir burletes y sellar rendijas sin bloquear la ventilación ni los mecanismos.",
    standfirst: "Una puerta con holgura o un cajón de persiana mal aislado puede dejar entrar aire frío durante todo el invierno. Con unas comprobaciones sencillas puedes localizar los puntos débiles y mejorarlos sin hacer reformas.",
    category: "aislamiento",
    tags: ["aislar puertas", "burletes", "cajón de persiana", "corrientes de aire", "ahorro energético"],
    published: "2026-12-20",
    updated: "2026-12-20",
    image: { src: "https://www.bricodepot.es/media/catalog/product/3/6/3663602885375_22c_bi.jpeg", alt: "Burlete con cepillo instalado en la parte inferior de una puerta para reducir las corrientes de aire" },
    sections: [
      { id: "localizar-corrientes", heading: "Localiza por dónde se cuela el aire", blocks: [
        { type: "p", text: "En un día fresco o ventoso, pasa la mano lentamente por el perímetro de la puerta, sobre todo por la parte inferior y las esquinas. Una tira fina de papel también ayuda: si se mueve cerca de la junta, puede haber una corriente. Comprueba igualmente el encuentro entre el marco y la pared y la zona por la que sale la cinta de la persiana." },
        { type: "p", text: "No confundas una corriente con la ventilación necesaria de la vivienda. Las rejillas de ventilación y las entradas de aire previstas para aparatos de combustión deben permanecer libres." }
      ]},
      { id: "burlete-puerta", heading: "Elige el burlete adecuado para la puerta", blocks: [
        { type: "p", text: "Para el hueco inferior puedes utilizar un bajo puerta de cepillo, goma o doble rodillo. Los modelos adhesivos son rápidos de colocar, mientras que los atornillados suelen resistir mejor el uso frecuente. En los laterales y la parte superior, una junta de espuma o caucho debe adaptarse al espacio sin impedir el cierre." },
        { type: "ol", items: ["Mide el ancho de la puerta y el hueco que queda con ella cerrada.", "Limpia y seca el marco antes de pegar cualquier junta adhesiva.", "Corta el burlete a la medida y colócalo sin estirarlo.", "Abre y cierra varias veces: la puerta debe moverse sin rozar ni necesitar fuerza."] },
        { type: "note", tone: "info", title: "No tapes cualquier abertura", text: "Si la puerta tiene una holgura prevista para la ventilación o forma parte de un sistema de combustión, consulta antes con un profesional. No reduzcas las entradas de aire necesarias para la seguridad." }
      ]},
      { id: "cajon-persiana", heading: "Mejora el aislamiento del cajón de la persiana", blocks: [
        { type: "p", text: "El cajón puede ser un punto débil porque comunica con el exterior y suele tener juntas poco ajustadas. Si dispone de tapa registrable desde el interior, existen kits específicos de aislamiento con láminas o paneles finos. Antes de comprar, comprueba el espacio disponible y que el material no interfiera con el giro del eje ni con el recorrido de la persiana." },
        { type: "ul", items: ["Revisa las juntas de la tapa y sustitúyelas si están deterioradas.", "Comprueba si la salida de la cinta tiene un pasacintas con cepillo o junta.", "Si instalas un aislante interior, deja libres el eje, los soportes y todas las partes móviles.", "No fuerces la tapa ni desmontes mecanismos eléctricos si no sabes cómo hacerlo."] },
        { type: "note", tone: "safety", title: "Cuidado con el mecanismo", text: "No introduzcas espuma, telas ni materiales sueltos cerca del eje o de la cinta. Si la persiana está motorizada o el cajón presenta daños, pide ayuda a un instalador." }
      ]},
      { id: "juntas-marco", heading: "Sella las juntas fijas, no las partes móviles", blocks: [
        { type: "p", text: "Las pequeñas fisuras entre el marco y la pared pueden sellarse con un producto adecuado al material y a si la junta está en interior o exterior. Retira el material viejo que esté suelto, limpia la superficie y aplica el sellador siguiendo las indicaciones del fabricante. No selles las uniones que permiten abrir la puerta ni los orificios de drenaje de carpinterías." },
        { type: "p", text: "Si la corriente procede de una grieta grande, de una caja de persiana deteriorada o de una puerta deformada, el sellador superficial puede no resolver el origen. En esos casos conviene valorar una reparación." }
      ]},
      { id: "comprobar-resultado", heading: "Comprueba el resultado y mantén la ventilación", blocks: [
        { type: "p", text: "Después de colocar los burletes, repite la prueba con papel y comprueba que las puertas cierran correctamente. Ventila a diario durante unos minutos, preferiblemente abriendo varias ventanas para renovar el aire con rapidez. Si has reducido infiltraciones, esta ventilación controlada cobra todavía más importancia." },
        { type: "checklist", title: "Lista rápida antes de terminar", items: ["He localizado las corrientes en puertas y cajones de persiana.", "He medido el hueco antes de elegir el burlete.", "Las puertas cierran sin rozar ni hacer fuerza.", "El aislante no toca mecanismos ni partes móviles.", "No he tapado rejillas ni entradas de aire obligatorias.", "Mantengo una rutina diaria de ventilación."] }
      ]},
      { id: "cuando-profesional", heading: "Cuándo conviene llamar a un profesional", blocks: [
        { type: "p", text: "Si la puerta está deformada, el marco se mueve, entra agua cuando llueve o el cajón de persiana está dañado, puede hacer falta reparar o ajustar la carpintería. También debes pedir asesoramiento si no sabes si una abertura cumple una función de ventilación o seguridad." },
        { type: "p", text: "Para completar el aislamiento, puedes revisar también [cómo aislar una ventana del frío sin hacer obras](art:aislar-ventana-del-frio-sin-obras) y aprender a [reducir el consumo eléctrico en casa](art:reducir-consumo-electrico-en-casa)." }
      ]}
    ],
    related: ["aislar-ventana-del-frio-sin-obras", "evitar-condensacion-ventanas", "reducir-consumo-electrico-en-casa"],
  },
  {
    slug: "eliminar-moho-paredes-causas-limpieza-segura",
    title: "Cómo eliminar el moho de las paredes: causas, limpieza segura y prevención",
    description: "Aprende a reconocer por qué aparece el moho en las paredes, cómo actuar ante pequeñas manchas con seguridad y cuándo necesitas una revisión profesional.",
    standfirst: "Limpiar una mancha puede mejorar el aspecto de la pared, pero si no corriges la humedad el moho volverá. La clave es identificar el origen, evitar exposiciones innecesarias y saber cuándo no conviene limpiarlo por cuenta propia.",
    category: "humedad-y-ventilacion",
    tags: ["moho", "humedad", "condensación", "ventilación", "limpieza segura"],
    published: "2026-12-20",
    updated: "2026-12-20",
    image: { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Mold_on_wall1.jpg?width=1280", alt: "Manchas de moho visibles en una pared interior" },
    sections: [
      { id: "por-que-aparece", heading: "Por qué aparece moho en una pared", blocks: [
        { type: "p", text: "El moho crece cuando hay humedad suficiente durante tiempo. En una vivienda puede deberse a condensación —por vapor interior y superficies frías—, a una filtración de lluvia o a una fuga de agua. También puede aparecer por humedad ascendente desde el terreno o por puentes térmicos en esquinas y encuentros de fachada." },
        { type: "ul", items: ["En ventanas, esquinas frías y detrás de muebles suele estar relacionado con condensación y poca circulación de aire.", "Una mancha que empeora después de llover puede indicar una filtración.", "La humedad persistente cerca del suelo, con sales o pintura desprendida, puede tener otro origen y necesita diagnóstico."] },
        { type: "p", text: "La ubicación orienta, pero no confirma por sí sola la causa. Si la mancha reaparece, crece o está acompañada de daños en el revestimiento, no te limites a cubrirla con pintura." }
      ]},
      { id: "antes-de-limpiar", heading: "Antes de limpiar: valora el tamaño y el origen", blocks: [
        { type: "p", text: "Si la zona afectada es extensa, el material está muy deteriorado, el moho vuelve continuamente o sospechas que se encuentra dentro de paredes, falsos techos o sistemas de ventilación, evita manipularlo y solicita una evaluación profesional. También conviene extremar la precaución si en casa hay personas especialmente sensibles al moho o con problemas respiratorios." },
        { type: "p", text: "En una mancha pequeña y superficial sobre una superficie dura y no porosa, puedes plantearte una limpieza doméstica prudente, siempre que no haya una fuga activa y puedas trabajar sin levantar polvo ni dispersar esporas." },
        { type: "note", tone: "safety", title: "Protege a las personas", text: "Mantén alejados a niños y mascotas. Usa guantes, protección ocular y una mascarilla bien ajustada adecuada para partículas; ventila la estancia hacia el exterior y evita cepillar en seco, lijar o raspar la zona." }
      ]},
      { id: "limpieza-pequena", heading: "Cómo actuar ante una mancha pequeña en una superficie dura", blocks: [
        { type: "ol", items: ["Lee las instrucciones del producto de limpieza y comprueba que es adecuado para la superficie.", "Prepara la zona: retira objetos cercanos, protege los materiales que puedan dañarse y evita que otras personas entren.", "Limpia con cuidado usando un paño húmedo y detergente adecuado, sin frotar en seco ni generar salpicaduras.", "Aclara o retira los restos según las indicaciones del producto y seca por completo la superficie.", "Desecha los paños desechables y los residuos en una bolsa cerrada; lávate bien las manos al terminar."] },
        { type: "p", text: "Los materiales porosos —como placas de yeso laminado, papel pintado, aislamiento o textiles— pueden retener crecimiento en su interior. Si están afectados, a menudo no basta con limpiar la superficie y puede ser necesario retirar y sustituir el material de forma controlada." },
        { type: "note", tone: "safety", title: "Nunca mezcles productos de limpieza", text: "No mezcles lejía con amoniaco, ácidos, vinagre ni otros limpiadores. Las mezclas pueden liberar gases peligrosos. No apliques biocidas o fungicidas de forma indiscriminada: sigue la etiqueta y no los uses como sustituto de eliminar la humedad." }
      ]},
      { id: "eliminar-humedad", heading: "Elimina la causa para evitar que vuelva", blocks: [
        { type: "ul", items: ["Si hay una fuga, repara el origen y deja secar la zona antes de cerrar o pintar.", "Si entra agua desde el exterior, revisa juntas, cubierta, fachada o encuentros con ventanas con ayuda profesional cuando sea necesario.", "Si se trata de condensación, ventila a diario y utiliza extractores al cocinar o ducharte.", "Mantén una temperatura interior razonablemente estable y evita que el aire quede estancado detrás de muebles pegados a paredes frías.", "No seques ropa en una habitación cerrada sin ventilación suficiente."] },
        { type: "p", text: "Un deshumidificador puede ayudar en determinadas circunstancias, pero no arregla una filtración ni sustituye una ventilación correcta. Antes de comprar uno, identifica qué aporta humedad a la estancia." },
        { type: "p", text: "Puedes ampliar la información en [cómo reducir la humedad de una habitación](art:reducir-humedad-habitacion) y [cómo evitar la condensación en las ventanas](art:evitar-condensacion-ventanas)." }
      ]},
      { id: "cuando-profesional", heading: "Cuándo llamar a un profesional", blocks: [
        { type: "checklist", title: "Pide una evaluación si…", items: ["La zona afectada es grande o se extiende por varias habitaciones.", "El moho reaparece poco después de limpiar.", "Hay olor a humedad persistente o daños en yeso, madera o aislamiento.", "La mancha aumenta después de lluvias o está cerca de tuberías.", "Sospechas humedad ascendente, filtraciones o crecimiento dentro de una pared.", "No puedes limpiar sin exponerte o dispersar polvo y esporas."] },
        { type: "p", text: "Un técnico podrá identificar la fuente de humedad y determinar si hay que reparar una fuga, mejorar la ventilación, corregir un puente térmico o retirar materiales afectados. Si vives en un edificio, informa también al propietario o a la comunidad cuando el origen pueda estar en elementos comunes." }
      ]},
      { id: "resumen", heading: "La idea clave: limpiar no basta", blocks: [
        { type: "p", text: "Una limpieza superficial solo es el primer paso cuando el problema es pequeño y está bien delimitado. Para que el moho no vuelva, hay que corregir la humedad, secar los materiales y mantener una ventilación adecuada. Si hay dudas sobre el origen o la extensión, prioriza un diagnóstico antes de tapar la mancha." }
      ]}
    ],
    related: ["reducir-humedad-habitacion", "evitar-condensacion-ventanas", "aislar-ventana-del-frio-sin-obras"],
  },

  {
    slug: "prevenir-intoxicacion-monoxido-carbono",
    title: "Cómo prevenir una intoxicación por monóxido de carbono en casa",
    description: "Identifica los riesgos del monóxido de carbono, mantén los aparatos de combustión y la ventilación en buen estado y aprende cómo actuar ante una sospecha.",
    standfirst: "El monóxido de carbono no se ve ni se huele, y una mala combustión puede acumularlo en una vivienda. La prevención depende del mantenimiento, la ventilación y el uso correcto de los aparatos.",
    category: "calefaccion-y-climatizacion",
    tags: ["monóxido de carbono", "calderas", "gas", "estufas", "seguridad doméstica"],
    published: "2026-12-21",
    updated: "2026-12-21",
    image: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Carbon_monoxide_alarm.jpg/1280px-Carbon_monoxide_alarm.jpg", alt: "Detector doméstico de monóxido de carbono sobre una superficie de madera" },
    sections: [
      { id: "que-es-y-de-donde-sale", heading: "Qué es y de dónde puede salir", blocks: [
        { type: "p", text: "El monóxido de carbono (CO) es un gas tóxico, incoloro, inodoro y no irritante. Se produce cuando materiales como gas natural, propano, carbón, madera o derivados del petróleo no se queman correctamente, por ejemplo por falta de oxígeno o una evacuación defectuosa de los gases." },
        { type: "p", text: "En una vivienda puede estar relacionado con calderas, calentadores, estufas de gas, braseros, chimeneas, estufas de leña o carbón y barbacoas. Un aparato que funciona con combustible necesita condiciones adecuadas de instalación, ventilación y evacuación." },
        { type: "p", text: "El CO no es lo mismo que el olor a gas: el monóxido no tiene olor. No esperes a notar un olor extraño para sospechar de una mala combustión." }
      ]},
      { id: "mantenimiento", heading: "Mantén los aparatos y conductos en condiciones", blocks: [
        { type: "ul", items: [
          "Haz que la instalación y los aparatos de combustión sean revisados por profesionales habilitados, respetando la periodicidad que corresponda a cada equipo y normativa.",
          "No pongas en marcha un aparato que presenta fallos, se apaga de forma anormal o muestra signos de deterioro.",
          "No tapes rejillas de ventilación ni entradas de aire, aunque notes corrientes.",
          "No alteres conductos, salidas de humos, calderas ni instalaciones de gas por tu cuenta.",
          "Después de una reforma que cambie tabiques, puertas, ventanas o ventilaciones, pide que un profesional compruebe que la instalación sigue teniendo el aire y la evacuación necesarios."
        ]},
        { type: "p", text: "El Instituto Nacional de Toxicología y Ciencias Forenses recomienda comprobar la correcta instalación y revisión de calderas y calefactores, mantener ventiladas las estancias y no bloquear las rejillas. La periodicidad concreta de las inspecciones no es idéntica para todos los aparatos: consulta la documentación del equipo y la normativa aplicable." }
      ]},
      { id: "senales-alerta", heading: "Señales que requieren atención", blocks: [
        { type: "ul", items: [
          "Llama amarilla o anaranjada cuando el aparato debería funcionar correctamente con una llama estable.",
          "Hollín, manchas oscuras o decoloración alrededor del aparato o de la salida de humos.",
          "El aparato se apaga, funciona de forma irregular o aparecen humedades o condensación inusual cerca de él.",
          "Dolor de cabeza, mareo, náuseas, cansancio, confusión o somnolencia en varias personas que comparten la vivienda."
        ]},
        { type: "note", tone: "safety", title: "Los síntomas pueden confundirse con una gripe", text: "No intentes diagnosticar una intoxicación por tu cuenta. Si varias personas se encuentran mal en una estancia con aparatos de combustión, salid al aire libre y solicitad ayuda urgente." }
      ]},
      { id: "detector-co", heading: "¿Conviene instalar un detector de CO?", blocks: [
        { type: "p", text: "Un detector específico de monóxido de carbono añade una capa de aviso, especialmente en viviendas con aparatos de combustión. Elige un equipo destinado expresamente a detectar CO —no un detector de humo— y sigue al pie de la letra las instrucciones del fabricante sobre ubicación, instalación, pruebas y sustitución." },
        { type: "p", text: "No existe una ubicación universal válida para todos los modelos: la distancia a aparatos, techos y paredes depende del diseño del detector y de sus instrucciones. No lo coloques donde pueda quedar tapado ni lo uses como sustituto del mantenimiento o de la ventilación." },
        { type: "p", text: "Esta guía no presenta el detector como una obligación general para todas las viviendas existentes. Los requisitos pueden depender del tipo de edificio, instalación y normativa aplicable." }
      ]},
      { id: "que-hacer", heading: "Qué hacer si sospechas que hay monóxido", blocks: [
        { type: "ol", items: [
          "Salid inmediatamente al exterior y llevad con vosotros a las demás personas y mascotas, sin deteneros a buscar el origen.",
          "Llamad al 112 desde fuera y explicad que sospecháis una posible exposición a monóxido de carbono.",
          "No volváis a entrar ni utilicéis de nuevo el aparato hasta que los servicios de emergencia o un profesional cualificado indiquen que es seguro.",
          "Aunque los síntomas mejoren al salir, solicitad valoración sanitaria urgente."
        ]},
        { type: "note", tone: "safety", title: "No arriesgues tu seguridad", text: "No vuelvas a entrar para apagar la caldera, abrir ventanas o rescatar objetos. La prioridad es salir y pedir ayuda desde un lugar seguro." }
      ]},
      { id: "lista-revision", heading: "Lista de comprobación para el invierno", blocks: [
        { type: "checklist", title: "Antes de utilizar calefacción de combustión", items: [
          "Sé qué aparatos de mi casa queman gas, madera, carbón u otro combustible.",
          "Tengo localizadas las rejillas de ventilación y están despejadas.",
          "He comprobado la fecha y las condiciones de revisión de cada aparato.",
          "No hay hollín, manchas ni signos visibles de deterioro en aparatos o conductos.",
          "Sé cómo salir de la vivienda y llamar al 112 si aparece una alarma o sospecha de CO.",
          "Si tengo detector de CO, conozco su fecha de caducidad y he seguido las pruebas indicadas por el fabricante."
        ]},
        { type: "p", text: "Para mejorar el confort sin comprometer la ventilación, consulta también [cómo ventilar la casa en invierno](art:ventilar-casa-en-invierno-sin-perder-calor) y [a qué temperatura poner la calefacción](art:temperatura-calefaccion-confort)." }
      ]},
      { id: "fuentes", heading: "Fuentes y alcance de esta guía", blocks: [
        { type: "ul", items: [
          "Instituto Nacional de Toxicología y Ciencias Forenses, Ministerio de Justicia: [Monóxido de carbono](https://www.mjusticia.gob.es/es/institucional/organismos/instituto-nacional/servicios/servicio-informacion/intoxicaciones-frecuentes/monoxido-carbono).",
          "Departamento de Interior y Seguridad Pública de la Generalitat de Catalunya: [Seguridad en el hogar](https://interior.gencat.cat/es/arees_dactuacio/proteccio_civil/consells_autoproteccio_emergencia/mes_consells_dautoproteccio/seguretat_a_la_llar/)."
        ]},
        { type: "p", text: "Las recomendaciones son generales. Las obligaciones de inspección y mantenimiento varían según el tipo de suministro, aparato, instalación y normativa vigente; ante dudas, consulta a la empresa mantenedora o a un instalador habilitado." }
      ]}
    ],
    related: ["temperatura-calefaccion-confort", "ventilar-casa-en-invierno-sin-perder-calor", "usar-aire-acondicionado-eficientemente"],
  },
  {
    slug: "detectar-y-evitar-fugas-agua-casa",
    title: "Cómo detectar fugas de agua en casa antes de que causen daños",
    description: "Aprende a localizar señales de fugas, comprobar el contador, revisar cisternas y grifos y actuar con seguridad ante una pérdida de agua.",
    standfirst: "Una fuga pequeña puede pasar desapercibida durante semanas y acabar dañando muebles, paredes o la vivienda vecina. Unas comprobaciones sencillas ayudan a descubrirla antes.",
    category: "ahorro-energetico",
    tags: ["fugas de agua", "fontanería", "contador", "cisterna", "ahorro de agua"],
    published: "2026-12-21",
    updated: "2026-12-21",
    image: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Leak_in_rusted_pipe_bottom_view.jpg/1280px-Leak_in_rusted_pipe_bottom_view.jpg", alt: "Punto de fuga con corrosión y gotas de agua en una tubería" },
    sections: [
      { id: "senales-de-fuga", heading: "Señales de que puede haber una fuga", blocks: [
        { type: "ul", items: [
          "El contador registra consumo cuando todos los grifos y aparatos que usan agua están cerrados.",
          "Aparecen manchas húmedas, pintura abombada, desconchones o un olor persistente a humedad.",
          "Se oyen ruidos de agua en tuberías o cisternas cuando nadie está utilizando agua.",
          "El inodoro pierde agua de forma continua hacia la taza, aunque no se vea un charco.",
          "Un grifo, latiguillo, llave o conexión gotea, o hay humedad bajo el fregadero y los lavabos."
        ]},
        { type: "p", text: "Una mancha no demuestra por sí sola que la fuga esté justo detrás: el agua puede desplazarse por el interior de un tabique o forjado. Si no encuentras el origen, evita romper paredes y solicita una revisión." }
      ]},
      { id: "prueba-contador", heading: "Comprueba si el contador registra consumo sin motivo", blocks: [
        { type: "ol", items: [
          "Localiza el contador y la llave de paso de tu vivienda. En algunos edificios están en un armario común o en una zona técnica.",
          "Asegúrate de que no se está usando agua: cierra grifos y comprueba que lavadora, lavavajillas, riego y otros equipos no estén llenando o funcionando.",
          "Anota la lectura del contador antes de acostarte y vuelve a comprobarla por la mañana, antes de consumir agua.",
          "Si la lectura ha cambiado sin que haya habido consumo, puede existir una fuga o algún equipo que haya utilizado agua. Repite la comprobación y consulta con la empresa suministradora o un fontanero."
        ]},
        { type: "p", text: "El MITECO describe esta prueba nocturna como una forma sencilla de detectar posibles fugas. Los contadores y sistemas de lectura no son todos iguales; si no sabes interpretar el tuyo, pide indicaciones a la empresa de agua." }
      ]},
      { id: "cisterna-y-grifos", heading: "Revisa cisternas, grifos y conexiones", blocks: [
        { type: "ul", items: [
          "Para comprobar una cisterna, puedes añadir unas gotas de colorante alimentario al agua del depósito sin tirar de la cadena. Si el color aparece en la taza sin accionar la descarga, puede haber una pérdida en el mecanismo.",
          "Mira alrededor de la base del inodoro, las llaves de escuadra, los latiguillos y las conexiones visibles.",
          "Seca la zona y coloca papel absorbente bajo una unión sospechosa para localizar pequeñas gotas.",
          "Repara los grifos que gotean y sustituye juntas o piezas deterioradas con recambios adecuados."
        ]},
        { type: "p", text: "No fuerces conexiones antiguas ni intentes reparar tuberías empotradas si no tienes experiencia. Una manipulación incorrecta puede agravar la fuga." }
      ]},
      { id: "si-encuentras-fuga", heading: "Qué hacer cuando encuentras una fuga", blocks: [
        { type: "ol", items: [
          "Si el agua sigue saliendo, cierra la llave de paso de la vivienda si puedes hacerlo sin riesgo.",
          "Aparta objetos y protege los muebles; recoge el agua solo si no existe riesgo eléctrico ni peligro por el estado del suelo o techo.",
          "Si el agua está cerca de enchufes, aparatos o del cuadro eléctrico, no pises la zona mojada ni toques equipos. Aléjate y pide ayuda a un profesional o a emergencias si hay peligro inmediato.",
          "Contacta con un fontanero o servicio de averías. Si vives de alquiler, informa al propietario; si afecta a elementos comunes o a otras viviendas, avisa también a la comunidad o administración de la finca.",
          "Haz fotografías de los daños y conserva la información de la incidencia por si necesitas comunicarla al seguro."
        ]},
        { type: "note", tone: "safety", title: "Agua y electricidad: mantén la distancia", text: "No manipules enchufes, electrodomésticos ni el cuadro eléctrico desde una zona mojada. Si necesitas cortar la electricidad y no puedes hacerlo desde un lugar seco y seguro, no te acerques: solicita ayuda." }
      ]},
      { id: "ausencias", heading: "Antes de irte de viaje", blocks: [
        { type: "p", text: "Si vas a ausentarte varios días, el MITECO recomienda cerrar la llave de paso del agua cuando no haya sistemas automáticos que necesiten suministro. Antes, comprueba si la vivienda tiene calefacción, riego, equipos o instalaciones que deban permanecer conectados y sigue las instrucciones de sus fabricantes." },
        { type: "ul", items: [
          "Localiza la llave general y asegúrate de que puedes accionarla sin herramientas ni fuerza excesiva.",
          "Revisa visualmente las zonas bajo fregaderos, lavabos, lavadora, lavavajillas y termo.",
          "No dejes en marcha aparatos que puedan llenar o evacuar agua si no es necesario.",
          "Si hay riego automático, piscina o equipos que dependan del agua, configura la ausencia de forma compatible con su funcionamiento."
        ]},
        { type: "p", text: "En edificios con instalaciones compartidas, no cierres válvulas comunitarias ni manipules elementos que no pertenezcan a tu vivienda. Consulta a la administración de la finca si no identificas la llave correcta." }
      ]},
      { id: "cuando-profesional", heading: "Cuándo llamar a un profesional", blocks: [
        { type: "checklist", title: "No lo dejes para después si…", items: [
          "El contador registra consumo sin explicación tras repetir la prueba.",
          "La humedad reaparece, aumenta o se extiende por paredes o techos.",
          "La fuga está en una tubería empotrada, una montante o una zona común.",
          "No puedes cerrar la llave de paso o la válvula está bloqueada.",
          "Hay daños en otra vivienda o riesgo de afectar a la instalación eléctrica."
        ]},
        { type: "p", text: "En un piso, el punto de origen y el recorrido de la tubería ayudan a determinar si la reparación corresponde a la vivienda o a elementos comunes. La responsabilidad concreta depende de la instalación, los títulos y las circunstancias; comunícalo cuanto antes a la comunidad y al seguro cuando proceda." }
      ]},
      { id: "fuentes", heading: "Fuentes y lecturas relacionadas", blocks: [
        { type: "ul", items: [
          "Ministerio para la Transición Ecológica y el Reto Demográfico: [Consejos para el ahorro de agua](https://www.miteco.gob.es/content/dam/miteco/es/cambio-climatico/temas/educacion-formacion-sensibilizacion-del-publico/fichas-ahorro-agua_tcm30-171552.pdf).",
          "Empresa Municipal Mixta d'Aigües de Tarragona (EMATSA): [Comprobación de fuga interior](https://www.ematsa.cat/es/tu-servicio/atencio-client/comprobacion-de-fuga-interior-y-acreditacion/)."
        ]},
        { type: "p", text: "Si una fuga ha provocado humedad o moho, consulta [cómo reducir la humedad en una habitación](art:reducir-humedad-habitacion) y [cómo eliminar el moho de las paredes con seguridad](art:eliminar-moho-paredes-causas-limpieza-segura)." }
      ]}
    ],
    related: ["reducir-humedad-habitacion", "eliminar-moho-paredes-causas-limpieza-segura", "reducir-consumo-electrico-en-casa"],
  },
]; 

export const sortedArticles = (): Article[] =>
  [...ARTICLES].sort((a, b) => b.published.localeCompare(a.published));

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function articlesInCategory(slug: string): Article[] {
  return sortedArticles().filter((a) => a.category === slug || (a.alsoIn ?? []).includes(slug as never));
}

function blockText(b: Block): string {
  switch (b.type) {
    case "p":
      return b.text;
    case "ul":
    case "ol":
      return b.items.join(" ");
    case "checklist":
      return `${b.title} ${b.items.join(" ")}`;
    case "note":
      return `${b.title} ${b.text}`;
    case "image":
      return b.caption ?? b.alt;
  }
}

export function articlePlainText(a: Article): string {
  return [a.title, a.standfirst, ...a.sections.flatMap((s) => [s.heading, ...s.blocks.map(blockText)])].join(" ");
}

/** Minutos de lectura estimados a ~200 palabras por minuto. */
export function readingTime(a: Article): number {
  const words = articlePlainText(a).replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

function normalize(s: string): string {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/** Búsqueda simple en el contenido local: todas las palabras deben aparecer. */
export function searchArticles(query: string): Article[] {
  const terms = normalize(query).split(/\s+/).filter((t) => t.length > 1);
  if (terms.length === 0) return [];
  return sortedArticles()
    .map((a) => {
      const title = normalize(a.title + " " + a.tags.join(" "));
      const body = normalize(articlePlainText(a));
      if (!terms.every((t) => body.includes(t) || title.includes(t))) return null;
      const score = terms.reduce((n, t) => n + (title.includes(t) ? 3 : 1), 0);
      return { a, score };
    })
    .filter((x): x is { a: Article; score: number } => x !== null)
    .sort((x, y) => y.score - x.score)
    .map((x) => x.a);
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
