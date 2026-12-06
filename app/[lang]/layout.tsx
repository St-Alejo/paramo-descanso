import type { Metadata, Viewport } from "next";
import { Fraunces, Schibsted_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { SITE_URL, getDict, isLocale, locales } from "@/lib/i18n";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Animaciones } from "@/components/motion/Animaciones";
import { TransicionPagina } from "@/components/motion/TransicionPagina";
import { Telon } from "@/components/motion/Telon";
import "../globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
  variable: "--font-fraunces",
  display: "swap",
});
const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  display: "swap",
});

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#F2EFE7",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDict(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.meta.sitio, template: "%s" },
    description: t.meta.descripcion,
    applicationName: "Páramo",
    formatDetection: { telephone: false },
  };
}

// Se ejecuta antes del primer pintado: marca si hay movimiento y si toca el telón.
const scriptCabecera = `(function(){var d=document.documentElement;d.classList.add('js');try{var r=matchMedia('(prefers-reduced-motion: reduce)').matches,e=/[?&]estatico=1/.test(location.search);if(!r){d.classList.add('mov')}if(!r&&!e&&!sessionStorage.getItem('paramo-telon')){d.classList.add('telon')}}catch(x){}})();`;

export default async function LayoutIdioma({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDict(lang);
  return (
    <html lang={lang} className={`${fraunces.variable} ${schibsted.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptCabecera }} />
      </head>
      <body>
        <a
          href="#contenido"
          className="sr-only-focusable fixed left-3 top-3 z-[100] rounded-full bg-turba px-5 py-3 text-niebla"
        >
          {t.nav.saltar}
        </a>
        <Navbar lang={lang} />
        <main id="contenido" tabIndex={-1} data-fondo-menu="" className="outline-none">
          {children}
        </main>
        <Footer lang={lang} />
        <Telon texto={t.telon} />
        <TransicionPagina />
        <SmoothScroll />
        <Animaciones />
      </body>
    </html>
  );
}
