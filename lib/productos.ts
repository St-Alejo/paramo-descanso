import type { Locale } from "./i18n";

export type Firmeza = "suave" | "media" | "firme";
export type Tamano = "sencillo" | "doble" | "queen" | "king";
export type ModeloSlug = "oceta" | "chingaza" | "sumapaz";

export const firmezas: Firmeza[] = ["suave", "media", "firme"];
export const tamanos: Tamano[] = ["sencillo", "doble", "queen", "king"];

export const medidas: Record<Tamano, string> = {
  sencillo: "100 × 190 cm",
  doble: "140 × 190 cm",
  queen: "160 × 190 cm",
  king: "200 × 200 cm",
};

export const SOBRECOSTO_DOS_LADOS = 350_000;

type Texto = Record<Locale, string>;

export interface Modelo {
  slug: ModeloSlug;
  nombre: string;
  firmezaBase: Firmeza;
  /** 1 (muy suave) a 5 (muy firme) */
  escala: number;
  altura: number;
  pesoQueen: number;
  precios: Record<Tamano, number>;
  lema: Texto;
  descripcion: Texto;
  capas: Record<Locale, string[]>;
  imagen: string;
  /** grosor relativo de la lana en el corte (0–1) */
  lana: number;
}

export const modelos: Modelo[] = [
  {
    slug: "oceta",
    nombre: "Ocetá",
    firmezaBase: "firme",
    escala: 4,
    altura: 24,
    pesoQueen: 41,
    precios: { sencillo: 3_480_000, doble: 4_600_000, queen: 5_200_000, king: 6_900_000 },
    lema: { es: "Firme como la roca de Ocetá.", en: "Firm as the Ocetá rock." },
    descripcion: {
      es: "Para quien duerme boca arriba o boca abajo y quiere sentir el apoyo sin hundirse. Una capa de lana sobre látex firme.",
      en: "For back and stomach sleepers who want to feel supported without sinking. One wool layer over firm latex.",
    },
    capas: {
      es: ["Funda de algodón orgánico", "Lana de páramo 3 cm", "Látex natural firme 14 cm", "Base de pino pátula"],
      en: ["Organic cotton cover", "Páramo wool 3 cm", "Firm natural latex 14 cm", "Pátula pine base"],
    },
    imagen: "/img/render-colchon.jpg",
    lana: 0.3,
  },
  {
    slug: "chingaza",
    nombre: "Chingaza",
    firmezaBase: "media",
    escala: 3,
    altura: 26,
    pesoQueen: 44,
    precios: { sencillo: 4_250_000, doble: 5_650_000, queen: 6_400_000, king: 8_300_000 },
    lema: { es: "El punto medio de la niebla.", en: "The middle ground of the mist." },
    descripcion: {
      es: "El que más eligen las parejas: cede en hombros y cadera y sostiene la espalda. Lana de 4 cm sobre látex medio.",
      en: "The one couples choose most: it gives at shoulders and hips and holds the back. 4 cm wool over medium latex.",
    },
    capas: {
      es: ["Funda de algodón orgánico", "Lana de páramo 4 cm", "Látex natural medio 16 cm", "Base de pino pátula"],
      en: ["Organic cotton cover", "Páramo wool 4 cm", "Medium natural latex 16 cm", "Pátula pine base"],
    },
    imagen: "/img/render-colchon.jpg",
    lana: 0.45,
  },
  {
    slug: "sumapaz",
    nombre: "Sumapaz",
    firmezaBase: "suave",
    escala: 2,
    altura: 30,
    pesoQueen: 49,
    precios: { sencillo: 5_900_000, doble: 7_800_000, queen: 8_900_000, king: 11_600_000 },
    lema: { es: "Reserva: doble capa de lana.", en: "Reserve: a double layer of wool." },
    descripcion: {
      es: "Nuestra pieza de reserva. Dos mantas de lana y látex zonificado en siete zonas para quien duerme de lado.",
      en: "Our reserve piece. Two wool batts and latex zoned in seven areas for side sleepers.",
    },
    capas: {
      es: ["Funda de algodón orgánico", "Lana de páramo 4 + 3 cm", "Látex natural zonificado 18 cm", "Base de pino pátula"],
      en: ["Organic cotton cover", "Páramo wool 4 + 3 cm", "Zoned natural latex 18 cm", "Pátula pine base"],
    },
    imagen: "/img/render-colchon.jpg",
    lana: 0.7,
  },
];

export const getModelo = (slug: string) => modelos.find((m) => m.slug === slug);

export interface Complemento {
  id: string;
  nombre: Texto;
  precio: number;
  nota: Texto;
}

export const complementos: Complemento[] = [
  {
    id: "almohada",
    nombre: { es: "Almohada de lana", en: "Wool pillow" },
    precio: 240_000,
    nota: { es: "Rellenable, 50 × 70 cm", en: "Refillable, 50 × 70 cm" },
  },
  {
    id: "ruana",
    nombre: { es: "Cobija Ruana", en: "Ruana blanket" },
    precio: 520_000,
    nota: { es: "Lana tejida en telar, 220 × 240 cm", en: "Loom-woven wool, 220 × 240 cm" },
  },
  {
    id: "protector",
    nombre: { es: "Protector de algodón", en: "Cotton protector" },
    precio: 380_000,
    nota: { es: "Queen; otras medidas en tienda", en: "Queen; other sizes in store" },
  },
];
