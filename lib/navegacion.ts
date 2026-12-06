import type { Dict, RutaKey } from "./i18n";

export const itemsMenu: Array<{ key: RutaKey; etiqueta: (t: Dict) => string }> = [
  { key: "inicio", etiqueta: (t) => t.nav.inicio },
  { key: "coleccion", etiqueta: (t) => t.nav.coleccion },
  { key: "materiales", etiqueta: (t) => t.nav.materiales },
  { key: "taller", etiqueta: (t) => t.nav.taller },
  { key: "showroom", etiqueta: (t) => t.nav.showroom },
  { key: "preguntas", etiqueta: (t) => t.nav.preguntas },
];
