import { getDict, type Locale } from "@/lib/i18n";
import { Acento, plano } from "@/components/ui/Acento";

/** Carpeta de la secuencia (manifest.json, poster.webp, l/ y p/). */
export const SECUENCIA_COLCHON = "/seq/colchon";

/**
 * La película del colchón: una toma continua que avanza con el scroll en un lienzo fijo, con tres
 * tarjetas de material y tres versos encima. Sin JS o con reduced-motion se ve el póster y, debajo,
 * las tarjetas y los versos en flujo normal.
 */
export function Pelicula({ lang, base = SECUENCIA_COLCHON }: { lang: Locale; base?: string }) {
  const t = getDict(lang);
  return (
    <section
      id="pelicula"
      data-testid="pelicula"
      data-secuencia={base}
      className="pelicula relative bg-lana"
      aria-labelledby="pelicula-titulo"
    >
      <div className="pelicula-recorrido" data-pelicula-recorrido="">
        <div className="pelicula-escena" data-pelicula-escena="">
          <div className="pelicula-cuadro">
            {/* El póster es el primer fotograma: se ve sin JS, con reduced-motion y mientras carga. */}
            <picture>
              <source media="(max-width: 767px), (orientation: portrait)" srcSet={`${base}/poster-p.webp`} />
              <img
              src={`${base}/poster.webp`}
              alt={t.pelicula.poster}
              loading="lazy"
              decoding="async"
              className="pelicula-poster"
              data-pelicula-poster=""
              data-testid="pelicula-poster"
              />
            </picture>
            <canvas className="pelicula-lienzo" data-pelicula-lienzo="" aria-hidden="true" />
            <div className="pelicula-velo" data-pelicula-velo="" aria-hidden="true" />
          </div>

          <header className="pelicula-cabeza contenedor" data-pelicula-cabeza="">
            <h2 id="pelicula-titulo" className="t-h2" aria-label={plano(t.pelicula.titulo)}>
              <Acento texto={t.pelicula.titulo} />
            </h2>
            <p className="t-lead mt-5 max-w-[34ch]">{t.pelicula.texto}</p>
          </header>

          <ol className="pelicula-tarjetas contenedor" data-testid="pelicula-tarjetas">
            {t.pelicula.tarjetas.map((c, i) => (
              <li key={c.nombre} className="pelicula-tarjeta" data-tarjeta={i}>
                <p className="pelicula-dato">{c.dato}</p>
                <h3 className="pelicula-nombre">{c.nombre}</h3>
                <p className="pelicula-texto">{c.texto}</p>
              </li>
            ))}
          </ol>

          <div className="pelicula-versos" data-testid="pelicula-versos">
            {t.anatomia.versos.map((v, i) => (
              <p key={v} className="pelicula-verso" data-verso={i}>
                <Acento texto={v} />
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
