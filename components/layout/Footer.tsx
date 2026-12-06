import Link from "next/link";
import { getDict, ruta, type Locale } from "@/lib/i18n";
import { itemsMenu } from "@/lib/navegacion";
import { MAPA, WHATSAPP_VISIBLE, enlaceWhatsApp } from "@/lib/whatsapp";
import { Emblema } from "@/components/ui/Emblema";
import { SelectorIdioma } from "./SelectorIdioma";
import { VolverArriba } from "./VolverArriba";

export function Footer({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <footer id="pie" data-tema-seccion="oscuro" className="oscuro grano relative overflow-hidden" data-fondo-menu="">
      <div className="contenedor pb-10 pt-20 md:pt-28">
        <div className="grid gap-12 md:grid-cols-[1.2fr_repeat(3,1fr)]">
          <div className="flex flex-col gap-5">
            <p className="t-h3 max-w-[14ch]">{t.footer.lema}</p>
            <SelectorIdioma lang={lang} etiqueta={t.nav.idioma} />
          </div>
          <nav aria-label={t.footer.explorar}>
            <h2 className="t-etiqueta mb-4 text-bruma">{t.footer.explorar}</h2>
            <ul className="flex flex-col gap-1">
              {itemsMenu.map((it) => (
                <li key={it.key}>
                  <Link href={ruta(lang, it.key)} className="enlace inline-flex min-h-9 items-center">
                    {it.etiqueta(t)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="t-etiqueta mb-4 text-bruma">{t.footer.visitanos}</h2>
            <address className="flex flex-col gap-2 not-italic">
              <span>{t.showroom.direccion}</span>
              <span className="text-bruma">{t.showroom.horario}</span>
              <a href={MAPA} target="_blank" rel="noopener noreferrer" className="enlace self-start">
                {t.comun.comoLlegar} ↗
              </a>
            </address>
          </div>
          <div>
            <h2 className="t-etiqueta mb-4 text-bruma">{t.footer.escribenos}</h2>
            <a
              href={enlaceWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="whatsapp-pie"
              className="enlace t-cifra text-xl"
            >
              {WHATSAPP_VISIBLE}
            </a>
            <h2 className="t-etiqueta mb-3 mt-8 text-bruma">{t.footer.legal}</h2>
            <ul className="flex flex-col gap-1">
              <li>
                <Link href={ruta(lang, "garantia")} className="enlace">
                  {t.footer.garantia}
                </Link>
              </li>
              <li>
                <Link href={ruta(lang, "privacidad")} className="enlace">
                  {t.footer.privacidad}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="relative mt-16 flex items-end justify-center md:mt-24">
          <Emblema
            className="pie-emblema w-[min(78vw,34rem)] text-frailejon"
            trazo={0.5}
            dibujable
          />
        </div>
        <p
          aria-hidden="true"
          className="font-display pointer-events-none mt-6 select-none text-center leading-[0.8] tracking-[-0.04em] text-niebla/90"
          style={{ fontSize: "clamp(5rem, 24vw, 22rem)", fontVariationSettings: '"opsz" 144, "SOFT" 100', fontWeight: 300 }}
        >
          Páramo
        </p>

        <div className="mt-12 flex flex-col gap-6 border-t border-niebla/15 pt-6 text-sm md:flex-row md:items-center md:justify-between">
          <p className="text-bruma">
            © {new Date().getFullYear()} {t.footer.derechos}. {t.comun.ficticio}
          </p>
          <VolverArriba etiqueta={t.nav.volverArriba} />
        </div>
      </div>
    </footer>
  );
}
