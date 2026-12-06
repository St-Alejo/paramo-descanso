import Image from "next/image";
import Link from "next/link";
import hero from "@/public/img/v2/hero-dormitorio.webp";
import { getDict, ruta, type Locale } from "@/lib/i18n";
import { PalabrasEnMascara, plano } from "@/components/ui/Acento";

/** El dormitorio a sangre: el colchón en su sitio y el páramo en la ventana. */
export function Hero({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section
      id="hero"
      data-tema-seccion="oscuro"
      data-testid="hero"
      className="hero oscuro relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      <div className="absolute inset-0" data-hero-imagen="">
        <Image
          src={hero}
          alt={t.hero.alt}
          loading="eager"
          fetchPriority="low"
          quality={72}
          sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
          placeholder="blur"
          className="size-full object-cover object-[42%_50%] md:object-[50%_62%]"
        />
        {/* Velo cálido solo donde va el texto: arriba en el teléfono, abajo a la izquierda en pantallas anchas. */}
        <div aria-hidden="true" className="hero-velo absolute inset-0" />
      </div>

      <div className="contenedor relative z-10 pb-14 pt-28 md:mt-auto md:pb-20 md:pt-40" data-hero-texto="">
        <h1 className="t-display hero-titulo" data-hero-titulo="" aria-label={plano(t.hero.titulo)}>
          <PalabrasEnMascara texto={t.hero.titulo} />
        </h1>
        <p className="t-lead mt-8 max-w-[40ch] text-niebla" data-hero-in="" style={{ "--i": 1 } as React.CSSProperties}>
          {t.hero.texto}
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" data-hero-in="" style={{ "--i": 2 } as React.CSSProperties}>
          <Link href={ruta(lang, "showroom")} className="boton boton-claro" data-testid="cta-hero">
            {t.hero.cta}
          </Link>
          <Link href={`${ruta(lang, "inicio")}#coleccion`} className="enlace inline-flex min-h-12 items-center font-semibold">
            {t.hero.cta2} →
          </Link>
        </div>
      </div>
    </section>
  );
}
