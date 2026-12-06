import type { es } from "./es";

// English content. Asterisks (*word*) mark the italic accent word.
export const en: typeof es = {
  meta: {
    sitio: "Páramo — house of rest",
    descripcion:
      "Mattresses and bedding handmade in Bogotá from Boyacá sheep's wool and natural latex. Configure your firmness and book a private showroom visit.",
    paginas: {
      coleccion: {
        t: "Mattresses",
        d: "Ocetá, Chingaza and Sumapaz: three hand-stitched wool and natural latex mattresses. Prices in Colombian pesos.",
      },
      materiales: {
        t: "Materials",
        d: "Inside a Páramo mattress: a tufted organic-cotton cover, coconut fibre, Boyacá wool and natural latex.",
      },
      taller: {
        t: "The workshop",
        d: "Eleven days, fourteen families and 216 stitches. The story of Páramo's workshop in Quinta Camacho, Bogotá.",
      },
      showroom: {
        t: "Showroom",
        d: "Book a private 45-minute visit to our Quinta Camacho showroom and lie down without hurry.",
      },
      preguntas: {
        t: "FAQ",
        d: "Delivery, 100-night trial, warranty, wool care and more.",
      },
      garantia: { t: "Warranty", d: "Ten-year warranty on structure and materials." },
      privacidad: { t: "Privacy", d: "This site uses no cookies and collects no personal data." },
      noEncontrada: { t: "Page not found", d: "This path got lost in the mist." },
    },
  },
  nav: {
    menu: "Menu",
    cerrar: "Close",
    agendar: "Book a visit",
    idioma: "Language",
    cambiarA: "Leer en español",
    saltar: "Skip to content",
    inicio: "Home",
    coleccion: "Collection",
    materiales: "Materials",
    taller: "The workshop",
    showroom: "Showroom",
    preguntas: "FAQ",
    abrirMenu: "Open menu",
    cerrarMenu: "Close menu",
    volverArriba: "Back to top",
    principal: "Main navigation",
  },
  comun: {
    desde: "From",
    firmeza: "Firmness",
    verYConfigurar: "View and configure",
    agendarWhatsApp: "Book by WhatsApp",
    escribenos: "Message us on WhatsApp",
    comoLlegar: "Directions",
    desliza: "Scroll",
    ficticio: "Fictional business created for a web portfolio. Prices and contact details are for demonstration only.",
    firmezas: { suave: "Soft", media: "Medium", firme: "Firm" },
    tamanos: { sencillo: "Single", doble: "Double", queen: "Queen", king: "King" },
  },
  telon: "Páramo, house of rest",
  hero: {
    titulo: "Sleep like the *mountain*",
    texto:
      "Mattresses of Boyacá wool and natural latex, hand-stitched in Bogotá. Tried by appointment, never in a hurry.",
    cta: "Book a private visit",
    cta2: "See the collection",
    alt: "Warm bedroom with a tufted mattress facing a large window onto the páramo at sunset",
  },
  origen: {
    titulo: "Wool from the *páramo*",
    texto:
      "At 3,200 metres wool grows dense to endure the frost. That same fibre regulates your temperature all night: it keeps you warm when the cold drops and lets heat out when there is too much.",
    dato: "Fourteen families in Sogamoso, Iza and Monguí sell us the whole fleece, once a year.",
    alt: "Golden páramo at dawn, with frailejones in the foreground and mist in the valleys",
  },
  capas: {
    titulo: "Four layers, *zero* glue",
    texto: "No foam inside: four materials held together only by 216 stitches.",
    alt: "Páramo mattress split into its four layers: tufted cover, coconut fibre, Boyacá wool and natural latex",
    items: [
      { nombre: "Tufted cover", texto: "Organic cotton pierced by 216 stitches. It comes off and goes in the wash." },
      { nombre: "Coconut fibre", texto: "A firm, airy sheet that spreads your weight and lets the mattress breathe." },
      { nombre: "Boyacá wool", texto: "Four centimetres of hand-carded fleece: warm in the frost, cool in the dry season." },
      { nombre: "Natural latex", texto: "Vulcanised tree sap with no fillers. It holds you without sinking." },
    ],
  },
  pelicula: {
    titulo: "The mattress *inside*",
    texto: "Keep scrolling: the mattress opens layer by layer, down to the last stitch.",
    poster: "The whole Páramo mattress on a cream background, before it opens into its layers",
    tarjetas: [
      { nombre: "Coconut fibre", dato: "Firm and airy", texto: "A sheet of pressed coconut spreads your weight and lets the mattress breathe inside." },
      { nombre: "Boyacá wool", dato: "4 cm of fleece", texto: "Shorn in Sogamoso, Iza and Monguí and carded by hand. Warm on frosty nights, cool in the dry spell." },
      { nombre: "Natural latex", dato: "Tree sap", texto: "Vulcanised with no fillers and pierced to breathe. It holds your hips without sinking." },
    ],
  },
  oficio: {
    titulo: "Eleven days, *four* movements",
    etapas: [
      {
        nombre: "Shearing",
        texto: "Once a year, in summer. We buy the whole fleece from fourteen families in Sogamoso, Iza and Monguí.",
        alt: "Hands shearing a sheep on the golden páramo",
      },
      {
        nombre: "Carding",
        texto: "Washed in warm water and coconut soap, carded by hand until the wool turns to cloud.",
        alt: "Close-up of washed, carded wool",
      },
      {
        nombre: "Tufting",
        texto: "216 stitches run through the mattress side to side. None of them uses glue.",
        alt: "An artisan's hands stitching the tufting of a mattress with a long needle",
      },
      {
        nombre: "Resting",
        texto: "Every piece rests 48 hours before leaving the workshop. Like bread.",
        alt: "Stacked mattresses resting in the workshop by a window",
      },
    ],
  },
  voces: {
    etiqueta: "Those who already sleep here",
    alt: "Checked wool blankets and folded linen sheets on a stone bench in afternoon light",
    titulo: "What people say *quietly*",
    items: [
      {
        texto:
          "I stopped waking up at three in the morning feeling hot. I can't explain it better: the bed no longer fights me.",
        nombre: "Mariana R.",
        lugar: "Chapinero, Bogotá",
      },
      {
        texto:
          "We went to the visit unsure and left with a two-firmness mattress. He sleeps on Firm, I sleep on Medium. Peace at home.",
        nombre: "Andrés & Lucía",
        lugar: "Chía",
      },
      {
        texto: "It smells of clean wool, not of a factory. It arrived wrapped in a cotton blanket with a handwritten note.",
        nombre: "Sofía T.",
        lugar: "Villa de Leyva",
      },
    ],
  },
  anatomia: {
    etiqueta: "Inside",
    titulo: "Layer by *layer*",
    capas: [
      { nombre: "Organic cotton cover", texto: "Woven in Medellín. Zips off, washes clean." },
      { nombre: "Páramo wool", texto: "4 cm of carded fleece. Warm in the frost, cool in the dry spell." },
      { nombre: "Natural latex", texto: "Tree sap, vulcanised with no fillers. Holds without sinking." },
      { nombre: "Pátula pine base", texto: "Reforested timber; slats that let it breathe." },
    ],
    versos: ["In the silence *of the mist*", "the body *lets go* of its weight", "and the mountain *holds you*"],
    altEstatico: "Páramo mattress with its layers apart: cover, wool, latex and wooden base",
    cargando: "Loading 3D model",
  },
  coleccion: {
    marquee: "wool · latex · cotton · timber · time · ",
    etiqueta: "The collection",
    titulo: "The *collection*",
    tabsLabel: "Mattress models",
  },
  configurador: {
    etiqueta: "Made to measure",
    titulo: "Choose how you want to *land*",
    modelo: "Model",
    firmeza: "Firmness",
    tamano: "Size",
    dosLados: "Two different sides",
    dosLadosAyuda: "Each half with its own firmness (+ COP 350,000)",
    ladoA: "Your side",
    ladoB: "The other side",
    resumen: "Your mattress",
    total: "Total",
    nota: "VAT included. Free delivery and setup in Bogotá and the Sabana.",
    mensaje:
      "Hello Páramo. I'd like to book a showroom visit to try the {modelo} {tamano} mattress ({medidas}), {firmeza} firmness. Reference price: {precio}.",
    corte: "Cross-section of the configured mattress",
  },
  showroom: {
    etiqueta: "Come lie down",
    titulo: "By appointment, *never rushed*",
    texto:
      "Forty-five minutes just for you in a Quinta Camacho house. Lie down on all three models, with coca tea or Nariño coffee.",
    direccion: "Cra. 9 #69-42, Quinta Camacho, Bogotá",
    horario: "Monday to Saturday · 10:00 to 18:00 · by appointment",
    alt: "Páramo showroom with a mattress next to a misty window",
    form: {
      titulo: "Request your visit",
      nombre: "Your name",
      fecha: "Preferred date",
      franja: "Time slot",
      franjas: ["Morning (10:00–12:00)", "Midday (12:00–14:00)", "Afternoon (14:00–18:00)"],
      modelo: "Model you want to try",
      todos: "All three",
      enviar: "Continue on WhatsApp",
      errorNombre: "Write your name so we know who to expect.",
      errorFecha: "Pick a date from tomorrow onwards.",
      listo: "Done. We opened WhatsApp with your message; if it didn't open, use this link:",
      mensaje:
        "Hello Páramo, I'm {nombre}. I'd like to book a showroom visit on {fecha}, {franja}, to try: {modelo}.",
    },
  },
  faq: {
    etiqueta: "Questions",
    titulo: "Before you *sleep*",
    verTodas: "See all questions",
    items: [
      {
        q: "Do you deliver outside Bogotá?",
        a: "Yes. In Bogotá and the Sabana delivery and setup are free and take 3 to 5 business days after the 11 days of making. Elsewhere in Colombia we ship by carrier in 5 to 8 days, priced by city.",
      },
      {
        q: "Can I return it if I don't get used to it?",
        a: "You have a 100-night trial. If it isn't for you, we pick it up and refund you, or swap the latex layer for another firmness once at no cost.",
      },
      {
        q: "What does the warranty cover?",
        a: "Ten years on structure, seams and sagging deeper than 2 cm. The cover has two years.",
      },
      {
        q: "How do I care for the wool?",
        a: "Rotate the mattress every three months during the first year and air it now and then. The cover zips off and washes at 30 °C. The wool needs no washing.",
      },
      {
        q: "I have allergies. Will the wool bother me?",
        a: "Washed, carded wool doesn't hold dust mites the way foams do. Even so, at your visit you can lie down as long as you like before deciding.",
      },
    ],
    grupos: [
      { titulo: "Buying and delivery", desde: 0, hasta: 1 },
      { titulo: "Trial and warranty", desde: 1, hasta: 3 },
      { titulo: "Care and health", desde: 3, hasta: 5 },
    ],
  },
  footer: {
    lema: "Handmade in Bogotá",
    explorar: "Explore",
    visitanos: "Visit us",
    escribenos: "Write to us",
    legal: "Legal",
    garantia: "Warranty",
    privacidad: "Privacy",
    derechos: "Páramo, house of rest",
  },
  paginas: {
    coleccion: {
      etiqueta: "Collection",
      titulo: "Three mattresses, *one* craft",
      texto:
        "Same materials, different firmness and wool thickness. All made to order in 11 days and tried at the showroom.",
      complementos: "For the bed",
      capas: "Layers",
      medidas: "Sizes and prices",
    },
    detalle: {
      volver: "Back to the collection",
      verPorDentro: "See inside",
      verEntero: "See whole",
      ficha: "Specifications",
      altura: "Height",
      peso: "Weight (Queen)",
      fabricacion: "Making",
      fabricacionValor: "11 days, made to order",
      garantia: "Warranty",
      garantiaValor: "10 years",
      prueba: "Trial",
      pruebaValor: "100 nights",
      cuidados: "Care",
      cuidadosTexto:
        "Rotate the mattress every three months in the first year. Air it with the window open one morning a month. The cover washes at 30 °C.",
      arrastra: "Drag to rotate",
      visorAlt: "3D model of the mattress",
    },
    materiales: {
      etiqueta: "Materials",
      titulo: "What's *inside*",
      texto: "Four layers, none of them synthetic. Here is each one, from top to bottom, and where it comes from.",
      capasExtra: [
        { nombre: "Linen interlining", texto: "A fine gauze that keeps the wool in place without glue." },
        { nombre: "Jute mesh", texto: "Separates latex from wood and lets air flow." },
      ],
      origenTitulo: "Where it *comes from*",
      origenTexto:
        "The wool travels 200 km from the páramos of Boyacá. The latex comes from certified plantations; the timber from reforested plantations in Cundinamarca.",
      lugares: ["Sogamoso", "Iza", "Monguí", "Bogotá"],
    },
    taller: {
      etiqueta: "The workshop",
      titulo: "Eleven days *won't* be rushed",
      intro:
        "Páramo began in 2011 in a Quinta Camacho garage with a borrowed sewing machine and a fleece bought at the Sogamoso market. Today we are nine people and we still sew by hand.",
      diasTitulo: "The eleven days",
      dias: [
        { d: "Day 1", t: "The fleece arrives and is checked by hand, tuft by tuft." },
        { d: "Days 2–3", t: "Washed in warm water and air-dried in the courtyard." },
        { d: "Days 4–5", t: "Carding and assembling the wool batts." },
        { d: "Day 6", t: "Latex cut to the chosen firmness." },
        { d: "Days 7–8", t: "Layering and 216 tufting stitches." },
        { d: "Day 9", t: "Closing the cover and checking the seams." },
        { d: "Days 10–11", t: "48 hours of rest, then delivery." },
      ],
      personasTitulo: "The *hands*",
      personas: [
        { nombre: "Doña Rosalba", rol: "Carding · 14 years at the workshop" },
        { nombre: "Héctor", rol: "Tufting · 9 years" },
        { nombre: "Valentina", rol: "Sewing and covers · 4 years" },
      ],
    },
    preguntas: {
      etiqueta: "FAQ",
      titulo: "Frequently asked *questions*",
      indice: "Topics",
    },
    garantia: {
      titulo: "Warranty",
      parrafos: [
        "Every Páramo mattress has a ten-year warranty on structure, seams and sagging deeper than 2 cm measured without weight. The cover has two years.",
        "The warranty does not cover stains, burns or damage from use on bases without central support.",
        "To claim it, message us on WhatsApp with a photo and your order number. We visit you in Bogotá or arrange shipping from other cities.",
      ],
    },
    privacidad: {
      titulo: "Privacy",
      parrafos: [
        "This is a portfolio site for a fictional business. It uses no cookies, has no analytics and stores no data on any server.",
        "The booking form only composes a WhatsApp message on your own device; nothing is sent until you decide to in that app.",
      ],
    },
    noEncontrada: {
      titulo: "This path got lost in the *mist*",
      texto: "The page you are looking for doesn't exist or has moved.",
      volver: "Back to home",
    },
  },
};
